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
            const userSnap = await db.collection('users').doc(apiKeyData.userId).get();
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
                timestamp: (doc.data() as any).timestamp?.toDate ? (doc.data() as any).timestamp.toDate() : (doc.data() as any).timestamp
            })) as any[];

            // Aggregate totals and daily usage (last 7 days)
            const now = new Date();
            const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);

            const dailyUsage: Record<string, { credits: number, requests: number }> = {};
            // Initialize last 7 days
            for (let i = 0; i < 7; i++) {
                const date = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);
                const dateStr = date.toISOString().split('T')[0];
                dailyUsage[dateStr] = { credits: 0, requests: 0 };
            }

            let totalTokens = 0;
            let promptTokens = 0;
            let completionTokens = 0;
            const byModel: Record<string, { tokens: number, requests: number, credits: number }> = {};

            history.forEach(item => {
                const dateStr = item.timestamp.toISOString().split('T')[0];
                if (dailyUsage[dateStr]) {
                    dailyUsage[dateStr].credits += (item.creditCost || 0);
                    dailyUsage[dateStr].requests += 1;
                }

                totalTokens += (item.tokens || 0);
                promptTokens += (item.promptTokens || 0);
                completionTokens += (item.completionTokens || 0);

                if (!byModel[item.model]) {
                    byModel[item.model] = { tokens: 0, requests: 0, credits: 0 };
                }
                byModel[item.model].tokens += (item.tokens || 0);
                byModel[item.model].requests += 1;
                byModel[item.model].credits += (item.creditCost || 0);
            });

            const balance = wallet ? wallet.balance : 0;
            const recentCreditsUsed = history.reduce((sum, item) => sum + (item.creditCost || 0), 0);

            // Calculate Velocity (Credits/Hour) over history duration
            let velocity = 0;
            let projectedExhaustionTime = null;

            if (history.length > 1) {
                const newest = history[0].timestamp;
                const oldest = history[history.length - 1].timestamp;
                const durationHrs = (newest.getTime() - oldest.getTime()) / (1000 * 60 * 60);

                if (durationHrs > 0.1) {
                    velocity = recentCreditsUsed / durationHrs;
                    const remainingCredits = limits.creditsPer5h - balance;
                    if (velocity > 0 && remainingCredits > 0) {
                        const hrsLeft = remainingCredits / velocity;
                        projectedExhaustionTime = new Date(Date.now() + hrsLeft * 60 * 60 * 1000);
                    }
                }
            }

            // Phase 2: Account Health Status
            let healthStatus: 'green' | 'yellow' | 'red' = 'green';
            let healthReason = 'Account is in good standing.';

            const percentRemaining = (1 - (balance / limits.creditsPer5h)) * 100;
            const hrsToExhaustion = projectedExhaustionTime
                ? (projectedExhaustionTime.getTime() - Date.now()) / (1000 * 60 * 60)
                : Infinity;

            if (percentRemaining < 10 || hrsToExhaustion < 1) {
                healthStatus = 'red';
                healthReason = percentRemaining < 5 ? 'Credits almost exhausted.' : 'Rapid consumption detected.';
            } else if (percentRemaining < 25 || hrsToExhaustion < 4) {
                healthStatus = 'yellow';
                healthReason = 'Balance is running low.';
            }

            // Phase 2: Smart Insights (Cost Savings)
            const proUsage = byModel['gemini-3-pro'] || { tokens: 0, credits: 0 };
            const flashUsage = byModel['gemini-3-flash'] || { tokens: 0, credits: 0 };

            // Potential savings if Pro usage was done on Flash (Flash is 10x cheaper in credits)
            const potentialSavings = proUsage.credits * 0.9; // 90% savings

            const insights = [];
            if (potentialSavings > 1000) {
                insights.push({
                    type: 'optimization',
                    title: 'Potential Cost Savings',
                    message: `You could save ~${Math.round(potentialSavings).toLocaleString()} credits by using Gemini 3 Flash for your Pro requests.`,
                    impact: 'high'
                });
            }
            if (flashUsage.requests > proUsage.requests * 2) {
                insights.push({
                    type: 'info',
                    title: 'Efficiency Champion',
                    message: 'Great job! You are using Flash for most of your requests, keeping costs low.',
                    impact: 'medium'
                });
            }

            // Phase 4: Team-Aware Aggregation
            const userData = userSnap.data() || {};
            const teamId = userData.teamId;
            let teamData = null;

            if (teamId && plan.tier === 'team') {
                const membersSnap = await db.collection('users').where('teamId', '==', teamId).get();
                const memberIds = membersSnap.docs.map(d => d.id);

                // Fetch usage for all team members
                const teamUsageSnap = await db.collection('mariecoder_usage')
                    .where('userId', 'in', memberIds)
                    .where('timestamp', '>=', sevenDaysAgo)
                    .get();

                const membersUsage: Record<string, { credits: number, requests: number, name: string }> = {};

                // Initialize members
                membersSnap.docs.forEach(doc => {
                    membersUsage[doc.id] = { credits: 0, requests: 0, name: doc.data().displayName || doc.data().email || 'Unnamed Member' };
                });

                teamUsageSnap.docs.forEach(doc => {
                    const data = doc.data();
                    if (membersUsage[data.userId]) {
                        membersUsage[data.userId].credits += data.creditCost || 0;
                        membersUsage[data.userId].requests += 1;
                    }
                });

                teamData = {
                    id: teamId,
                    name: userData.teamName || 'Your Team',
                    seats: {
                        total: userData.totalSeats || 5, // Default to 5 seats if not specified
                        used: memberIds.length
                    },
                    memberStats: Object.entries(membersUsage).map(([id, stats]) => {
                        const lastActivity = history.find(h => h.userId === id)?.timestamp || null;
                        const status = lastActivity && (Date.now() - lastActivity.getTime() < 24 * 60 * 60 * 1000)
                            ? 'active' : 'inactive';

                        return {
                            userId: id,
                            status,
                            ...stats
                        };
                    }).sort((a, b) => b.credits - a.credits)
                };

                // Add team-level insights
                const highConsumer = teamData.memberStats[0];
                if (highConsumer && highConsumer.credits > recentCreditsUsed * 0.5 && teamData.memberStats.length > 1) {
                    insights.push({
                        type: 'warning',
                        title: 'Concentrated Usage',
                        message: `${highConsumer.name} is responsible for ${Math.round((highConsumer.credits / Object.values(membersUsage).reduce((acc, v) => acc + v.credits, 0)) * 100)}% of team usage.`,
                        impact: 'medium'
                    });
                }

                if (teamData.seats.used >= teamData.seats.total) {
                    insights.push({
                        type: 'info',
                        title: 'Seats Reached Capacity',
                        message: 'Your team has filled all available seats. Upgrade to add more members.',
                        impact: 'low'
                    });
                }
            }

            res.json({
                totalTokens,
                promptTokens,
                completionTokens,
                requests: history.length,
                byModel,
                dailyUsage: Object.entries(dailyUsage)
                    .map(([date, data]) => ({ date, ...data }))
                    .sort((a, b) => a.date.localeCompare(b.date)),
                account: {
                    health: { status: healthStatus, reason: healthReason },
                    insights: insights,
                    team: teamData
                },
                plan: {
                    tier: plan.tier,
                    limits: {
                        credits: limits.creditsPer5h,
                        resetIntervalHours: limits.resetIntervalHours
                    },
                    currentUsage: {
                        balance: balance,
                        percentUsed: (balance / limits.creditsPer5h) * 100,
                        reserved: wallet?.reservedBalance || 0
                    },
                    projection: {
                        velocityCreditsPerHour: velocity.toFixed(2),
                        projectedExhaustionTime: projectedExhaustionTime
                    }
                },
                ledger: {
                    recentTransactions: ledger
                },
                period: {
                    start: history.length > 0 ? history[history.length - 1].timestamp : sevenDaysAgo,
                    end: now
                }
            });

        } catch (error) {
            res.status(500).json({
                error: 'Failed to fetch usage analytics',
                message: error instanceof Error ? error.message : 'Unknown error'
            });
        }
    });
});
