/**
 * OpenAI-Compatible Types for MarieCoder AI Provider
 * These types mirror the OpenAI API structure for compatibility with OpenRouter-style clients
 */

// ============================================
// Model Types
// ============================================

// ============================================
// Model Types
// ============================================

export interface Model {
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

export interface ModelList {
    object: 'list';
    data: Model[];
}

// ============================================
// Message Types
// ============================================

export type MessageRole = 'system' | 'user' | 'assistant' | 'function' | 'tool';

export interface ContentPart {
    type: 'text' | 'image_url';
    text?: string;
    image_url?: {
        url: string;
        detail?: 'auto' | 'low' | 'high';
    };
}

export interface ChatMessage {
    role: MessageRole;
    content: string | ContentPart[];
    name?: string;
    function_call?: {
        name: string;
        arguments: string;
    };
    tool_calls?: {
        id: string;
        type: 'function';
        function: {
            name: string;
            arguments: string;
        };
    }[];
}

// ============================================
// Chat Completion Types
// ============================================

export interface ChatCompletionChoice {
    index: number;
    message: ChatMessage;
    finish_reason: 'stop' | 'length' | 'function_call' | 'content_filter' | null;
}

export interface ChatCompletionChunkChoice {
    index: number;
    delta: {
        role?: MessageRole;
        content?: string;
        function_call?: {
            name?: string;
            arguments?: string;
        };
    };
    finish_reason: 'stop' | 'length' | 'function_call' | 'content_filter' | null;
}

export interface ChatCompletionUsage {
    prompt_tokens: number;
    completion_tokens: number;
    total_tokens: number;
}

export interface ChatCompletion {
    id: string;
    object: 'chat.completion';
    created: number;
    model: string;
    choices: ChatCompletionChoice[];
    usage?: ChatCompletionUsage;
}

export interface ChatCompletionChunk {
    id: string;
    object: 'chat.completion.chunk';
    created: number;
    model: string;
    choices: ChatCompletionChunkChoice[];
    usage?: ChatCompletionUsage;
}

// ============================================
// Request Types
// ============================================

export interface ChatCompletionCreateParams {
    model?: string;
    messages: ChatMessage[];
    temperature?: number;
    top_p?: number;
    n?: number;
    stream?: boolean;
    stop?: string | string[];
    max_tokens?: number;
    presence_penalty?: number;
    frequency_penalty?: number;
    logit_bias?: Record<string, number>;
    user?: string;
    response_format?: { type: 'text' | 'json_object' };
    tools?: {
        type: 'function';
        function: {
            name: string;
            description?: string;
            parameters?: Record<string, unknown>;
        };
    }[];
    tool_choice?: 'none' | 'auto' | 'required' | { type: 'function'; function: { name: string } };
}

/**
 * Backward compatibility alias for backend handlers
 */
export type ChatCompletionRequest = ChatCompletionCreateParams;

// ============================================
// Provider Configuration
// ============================================

export interface GeminiProviderConfig {
    projectId: string;
    location: string;
    modelMapping?: Record<string, string>;
    defaultModel?: string;
}

export interface CloudflareProviderConfig {
    accountId: string;
    apiToken: string;
    modelMapping?: Record<string, string>;
    defaultModel?: string;
}

// ============================================
// Backend Specific Types
// ============================================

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

// ============================================
// Vertex AI Internal Types
// ============================================

export interface VertexPart {
    text?: string;
    inlineData?: {
        mimeType: string;
        data: string;
    };
}

export interface VertexContent {
    role: string;
    parts: VertexPart[];
}

export interface VertexGenerateContentRequest {
    contents: VertexContent[];
    generationConfig?: {
        temperature?: number;
        topP?: number;
        topK?: number;
        candidateCount?: number;
        maxOutputTokens?: number;
        stopSequences?: string[];
        responseMimeType?: string;
    };
    safetySettings?: {
        category: string;
        threshold: string;
    }[];
    systemInstruction?: VertexContent;
}

export interface VertexGenerateContentResponse {
    candidates: {
        content: {
            parts: { text?: string }[];
            role: string;
        };
        finishReason: string;
        safetyRatings?: {
            category: string;
            probability: string;
        }[];
    }[];
    usageMetadata?: {
        promptTokenCount: number;
        candidatesTokenCount: number;
        totalTokenCount: number;
    };
}

// ============================================
// Streaming Types
// ============================================

export type StreamCallback = (chunk: ChatCompletionChunk) => void;

export interface StreamOptions {
    onChunk: StreamCallback;
    onComplete: (completion: ChatCompletion) => void;
    onError: (error: Error) => void;
}