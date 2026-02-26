/**
 * Usage Tracking Service
 */
import { UsageTrackingPayload, UserPlan } from '../types.js';
export declare function getUserPlan(userId: string): Promise<UserPlan>;
export declare function addTokenUsage(userId: string, model: string, promptTokens: number, completionTokens: number, completionId: string, reservedCredits?: number): Promise<void>;
export declare function trackUsage(data: UsageTrackingPayload, reservedCredits?: number): Promise<string>;
export declare function checkQuota(userId: string, model: string): Promise<{
    allowed: boolean;
    reason?: string;
}>;
