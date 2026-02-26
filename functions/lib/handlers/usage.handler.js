/**
 * Usage Analytics Handler
 */
import { https } from 'firebase-functions';
import { db, corsHandler } from '../config.js';
import { validateAPIKey } from '../services/auth.service.js';
import { getUserPlan } from '../services/usage.service.js';
import * as walletService from '../services/wallet.service.js';
import { PLAN_LIMITS } from '../config.js';
export const getUsageAnalytics = https.onRequest(async (req, res) => {
    corsHandler(req, res, async () => {
        if (req.method !== 'GET') {
            res.status(405).json({ error: 'Method Not Allowed' });
            return;
        }
        const apiKeyData = await validateAPIKey(req.headers.authorization);
        if (!apiKeyData) {
            res.status(401).json({ error: 'Invalid or missing API key' });
            return;
        }
        try {
            const plan = await getUserPlan(apiKeyData.userId);
            const wallet = await walletService.getWallet(apiKeyData.userId);
            const ledger = await walletService.getLedgerHistory(apiKeyData.userId, 10);
            const limits = PLAN_LIMITS[plan.tier];
            // Fetch recent detailed usage
            const usageSnapshot = await db.collection('mariecoder_usage')
                .where('userId', '==', apiKeyData.userId)
                .orderBy('timestamp', 'desc')
                .limit(50)
                .get();
            const history = usageSnapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data(),
                timestamp: doc.data().timestamp?.toDate ? doc.data().timestamp.toDate() : doc.data().timestamp
            }));
            // Aggregate totals
            const dailyCost = history.reduce((sum, item) => sum + (item.costUsd || 0), 0);
            const recentCreditsUsed = history.reduce((sum, item) => sum + (item.creditCost || 0), 0);
            const balance = wallet ? wallet.balance : 0;
            // Calculate Velocity (Credits/Hour) over last 50 requests
            let velocity = 0;
            let projectedExhaustionTime = null;
            if (history.length > 1) {
                const newest = history[0].timestamp;
                const oldest = history[history.length - 1].timestamp;
                const durationHrs = (newest.getTime() - oldest.getTime()) / (1000 * 60 * 60);
                if (durationHrs > 0) {
                    velocity = recentCreditsUsed / durationHrs;
                    const remainingCredits = limits.creditsPer5h - balance;
                    if (velocity > 0 && remainingCredits > 0) {
                        const hrsLeft = remainingCredits / velocity;
                        projectedExhaustionTime = new Date(Date.now() + hrsLeft * 60 * 60 * 1000);
                    }
                }
            }
            res.json({
                plan: {
                    tier: plan.tier,
                    limits: {
                        credits: limits.creditsPer5h,
                        resetIntervalHours: limits.resetIntervalHours
                    },
                    currentUsage: {
                        balance: balance,
                        percentUsed: (balance / limits.creditsPer5h) * 100
                    },
                    projection: {
                        velocityCreditsPerHour: velocity.toFixed(2),
                        projectedExhaustionTime: projectedExhaustionTime
                    }
                },
                ledger: {
                    recentTransactions: ledger
                },
                analytics: {
                    recentRequestsCount: history.length,
                    estimatedDailyCostUsd: dailyCost,
                    last50Requests: history
                }
            });
        }
        catch (error) {
            res.status(500).json({
                error: 'Failed to fetch usage analytics',
                message: error instanceof Error ? error.message : 'Unknown error'
            });
        }
    });
});
//# sourceMappingURL=usage.handler.js.map