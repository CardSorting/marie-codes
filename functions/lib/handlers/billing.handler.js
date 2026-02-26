/**
 * Billing Handlers - Stripe Webhooks
 */
import { https, logger } from 'firebase-functions';
import { db, corsHandler, FieldValue } from '../config.js';
import * as walletService from '../services/wallet.service.js';
import { PLAN_LIMITS } from '../config.js';
export const stripeWebhook = https.onRequest(async (req, res) => {
    corsHandler(req, res, async () => {
        if (req.method !== 'POST') {
            res.status(405).send('Method Not Allowed');
            return;
        }
        const event = req.body;
        try {
            switch (event.type) {
                case 'checkout.session.completed': {
                    const session = event.data.object;
                    const userId = session.client_reference_id;
                    const tier = (session.metadata?.tier || 'pro');
                    if (userId) {
                        const limits = PLAN_LIMITS[tier];
                        // 1. Immutable Ledger & Wallet Credit (Atomic)
                        await walletService.creditCredits(userId, limits.creditsPer5h, 'REFILL', session.id);
                        // 2. Secondary stats update (Legacy User document sync)
                        await db.collection('users').doc(userId).set({
                            tier: tier,
                            planId: session.subscription,
                            subscriptionId: session.subscription,
                            lastUsageReset: FieldValue.serverTimestamp()
                        }, { merge: true });
                        logger.info(`User ${userId} upgraded to ${tier} - Wallet Refilled`);
                    }
                    break;
                }
                case 'customer.subscription.deleted': {
                    const subscription = event.data.object;
                    const usersSnapshot = await db.collection('users')
                        .where('subscriptionId', '==', subscription.id)
                        .limit(1)
                        .get();
                    if (!usersSnapshot.empty) {
                        const userId = usersSnapshot.docs[0].id;
                        await db.collection('users').doc(userId).update({
                            tier: 'free',
                            subscriptionId: null,
                            planId: 'free-default'
                        });
                        logger.info(`User ${userId} downgraded to free`);
                    }
                    break;
                }
                default:
                    logger.info(`Unhandled event type ${event.type}`);
            }
            res.json({ received: true });
        }
        catch (error) {
            logger.error('Webhook error:', error);
            res.status(400).send(`Webhook Error: ${error instanceof Error ? error.message : 'Unknown error'}`);
        }
    });
});
//# sourceMappingURL=billing.handler.js.map