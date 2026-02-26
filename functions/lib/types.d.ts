/**
 * Shared Type Definitions for MarieCoder AI Provider
 */
export interface ChatCompletionRequest {
    model: string;
    messages: {
        role: 'system' | 'user' | 'assistant';
        content: string | {
            type: string;
            text?: string;
            image_url?: {
                url: string;
            };
        }[];
    }[];
    temperature?: number;
    top_p?: number;
    max_tokens?: number;
    stream?: boolean;
    stop?: string | string[];
}
export interface APIKeyData {
    id: string;
    name: string;
    userId: string;
    active: boolean;
    createdAt: any;
    lastUsed: any;
    prefix: string;
    rateLimit?: {
        requestsPerMinute: number;
        requestsPerDay: number;
    };
    planInfo?: UserPlan;
}
export interface UserPlan {
    tier: 'free' | 'pro' | 'max' | 'team';
    planId: string;
    subscriptionId?: string;
    lastUsageReset: any;
}
export interface UsageMetadata {
    promptTokens?: number;
    completionTokens?: number;
    totalTokens?: number;
}
export interface UsageTrackingPayload {
    userId: string;
    model: string;
    fullText: string;
    completionId: string;
    stream: boolean;
    usageMetadata: UsageMetadata | null;
    timestamp: string;
}
export interface ModelDetail {
    id: string;
    name: string;
    created: number;
    owned_by: string;
    context_length: number;
    pricing?: {
        prompt: string;
        completion: string;
    };
}
