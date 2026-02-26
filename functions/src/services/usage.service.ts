/**
 * Usage Tracking Service
 */

import { db, PLAN_LIMITS, TIER_MODELS, MODEL_PRICING, CREDIT_WEIGHTS, FieldValue } from '../config.js';
import { logger } from 'firebase-functions';
import { UsageTrackingPayload, UserPlan } from '../types.js';
import * as walletService from './wallet.service.js';



// Quota Cache (60s TTL)
const CACHE_TTL = 60 * 1000;
const quotaCache = new Map<string, { plan: UserPlan, expires: number }>();

export async function getUserPlan(userId: string): Promise<UserPlan> {
    // Check Cache
    const cached = quotaCache.get(userId);
    if (cached && cached.expires > Date.now()) {
        return cached.plan;
    }

    const userDoc = await db.collection('users').doc(userId).get();
    let plan: UserPlan;

    if (!userDoc.exists) {
        // Default to free plan if not specified
        plan = {
            tier: 'free',
            planId: 'free-default',
            lastUsageReset: FieldValue.serverTimestamp()
        };
    } else {
        const userData = userDoc.data()!;
        plan = {
            tier: userData.tier || 'free',
            planId: userData.planId || 'free-default',
            subscriptionId: userData.subscriptionId,
            lastUsageReset: userData.lastUsageReset || FieldValue.serverTimestamp()
        } as UserPlan;
    }

    // Update Cache
    quotaCache.set(userId, { plan, expires: Date.now() + CACHE_TTL });
    return plan;
}

export async function addTokenUsage(userId: string, model: string, promptTokens: number, completionTokens: number, completionId: string, reservedCredits?: number) {
    const totalTokens = promptTokens + completionTokens;
    const weight = CREDIT_WEIGHTS[model] || 1;
    const credits = (totalTokens / 1000) * weight;

    // 1. Immutable Ledger & Wallet Debit/Settlement (Atomic)
    if (reservedCredits && reservedCredits > 0) {
        await walletService.settleCredits(userId, reservedCredits, credits, completionId);
    } else {
        await walletService.debitCredits(userId, credits, completionId, { model, tokens: totalTokens });
    }

    // Invalidate Cache for this user
    quotaCache.delete(userId);

    // Check thresholds asynchronously
    checkThresholds(userId, credits).catch(err => logger.error('Threshold check failed', err));
}

async function checkThresholds(userId: string, newCredits: number) {
    const plan = await getUserPlan(userId);
    const limits = PLAN_LIMITS[plan.tier];

    // Use wallet balance for most accurate check
    const wallet = await walletService.getWallet(userId);
    const currentCredits = wallet ? wallet.balance : 0; // Legacy fallback removed

    const usagePercent = (currentCredits / limits.creditsPer5h) * 100;
    const oldPercent = ((currentCredits - newCredits) / limits.creditsPer5h) * 100;

    if (usagePercent >= 100 && oldPercent < 100) {
        await logThresholdReached(userId, plan.tier, 100);
    } else if (usagePercent >= 80 && oldPercent < 80) {
        await logThresholdReached(userId, plan.tier, 80);
    }
}

async function logThresholdReached(userId: string, tier: string, threshold: number) {
    await db.collection('mariecoder_audit_logs').add({
        type: 'quota_threshold_reached',
        userId,
        tier,
        threshold,
        timestamp: FieldValue.serverTimestamp()
    });
    logger.warn('Quota threshold reached', { userId, tier, threshold });
}

export async function trackUsage(data: UsageTrackingPayload, reservedCredits?: number) {
    logger.info('Tracking usage', { completionId: data.completionId, stream: data.stream, reservedCredits });

    try {
        let promptTokens = data.usageMetadata?.promptTokens || 0;
        let completionTokens = data.usageMetadata?.completionTokens || 0;
        let totalTokens = data.usageMetadata?.totalTokens || 0;
        let isEstimated = false;

        if (!totalTokens) {
            // Fallback estimation (Conservative 1:0.8 ratio)
            totalTokens = Math.ceil(data.fullText.length * 0.8);
            promptTokens = Math.ceil(totalTokens * 0.25);
            completionTokens = totalTokens - promptTokens;
            isEstimated = true;
            logger.info('Using estimated tokens', { completionId: data.completionId, totalTokens });
        }

        // Calculate Internal Cost (Infrastructure)
        const pricing = MODEL_PRICING[data.model] || { prompt: 0, completion: 0 };
        const costUsd = (promptTokens * pricing.prompt) + (completionTokens * pricing.completion);

        // Calculate Credit Cost (User Facing)
        const weight = CREDIT_WEIGHTS[data.model] || 1;
        const creditCost = (totalTokens / 1000) * weight;

        // 1. Update detailed usage log
        const usageRef = await db.collection('mariecoder_usage').add({
            userId: data.userId,
            model: data.model,
            tokens: totalTokens,
            promptTokens,
            completionTokens,
            costUsd,
            creditCost,
            completionId: data.completionId,
            timestamp: new Date(data.timestamp),
            stream: data.stream,
            reservedCredits,
            isEstimated,
            processedAt: FieldValue.serverTimestamp()
        });

        // 2. Add to Audit Log
        await db.collection('mariecoder_audit_logs').add({
            type: 'usage_tracked',
            completionId: data.completionId,
            usageId: usageRef.id,
            userId: data.userId,
            model: data.model,
            timestamp: FieldValue.serverTimestamp(),
            metadata: {
                stream: data.stream,
                estimated: isEstimated,
                costUsd,
                creditCost,
                reservedCredits
            }
        });

        logger.info('Usage and audit log completed', {
            completionId: data.completionId,
            totalTokens,
            creditCost
        });

        // 3. Centralized Wallet & Ledger Update
        await addTokenUsage(data.userId, data.model, promptTokens, completionTokens, data.completionId, reservedCredits);

        return usageRef.id;
    } catch (error) {
        logger.error('Failed to track usage:', error);
        throw error;
    }
}

export async function checkQuota(userId: string, model: string): Promise<{ allowed: boolean; reason?: string }> {
    const plan = await getUserPlan(userId);

    // 1. Check Model Access
    const allowedModels = TIER_MODELS[plan.tier] || TIER_MODELS.free;
    if (!allowedModels.includes(model)) {
        return {
            allowed: false,
            reason: `Model ${model} is not available on the ${plan.tier} tier. Upgrade to access.`
        };
    }

    // 2. Check Quota Reset (and Wallet Top-up sync if needed)
    const limits = PLAN_LIMITS[plan.tier];
    const lastReset = plan.lastUsageReset.toDate ? plan.lastUsageReset.toDate() : new Date(plan.lastUsageReset);
    const resetTime = new Date(lastReset.getTime() + limits.resetIntervalHours * 60 * 60 * 1000);

    if (new Date() > resetTime) {
        // Reset legacy quota and sync Wallet Refill
        await db.collection('users').doc(userId).update({
            lastUsageReset: FieldValue.serverTimestamp()
        });

        // Ledger entry for periodic refill
        await walletService.creditCredits(userId, limits.creditsPer5h, 'REFILL', `reset-${Date.now()}`);

        quotaCache.delete(userId);
        return { allowed: true };
    }

    // 3. Check Wallet Balance with 5% Overdraft Grace
    const wallet = await walletService.getWallet(userId);
    const currentCredits = wallet ? wallet.balance : 0;
    const overdraftLimit = limits.creditsPer5h * 1.05;

    if (currentCredits >= overdraftLimit) {
        return {
            allowed: false,
            reason: `Credit quota exceeded for the ${plan.tier} tier (${limits.creditsPer5h.toLocaleString()} credits per ${limits.resetIntervalHours}h). Try again after ${resetTime.toLocaleTimeString()}.`
        };
    }

    return { allowed: true };
}
