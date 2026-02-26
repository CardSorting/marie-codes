/**
 * Utility functions for MarieCoder AI Provider
 */
import { ChatMessage, ChatCompletion, ChatCompletionChunk, ChatCompletionChunkChoice, VertexContent, VertexGenerateContentResponse } from './types.js';
export declare function generateCompletionId(): string;
/**
 * Convert OpenAI messages to Vertex AI content format
 */
export declare function convertMessagesToVertex(messages: ChatMessage[], systemInstruction?: string): {
    contents: VertexContent[];
    systemInstruction?: VertexContent;
};
/**
 * Convert Vertex AI response to OpenAI ChatCompletion format
 */
export declare function convertVertexToChatCompletion(response: VertexGenerateContentResponse, model: string): ChatCompletion;
/**
 * Create a streaming chunk
 */
export declare function createStreamChunk(id: string, model: string, content: string, finishReason?: ChatCompletionChunkChoice['finish_reason']): ChatCompletionChunk;
/**
 * Create the final streaming chunk
 */
export declare function createFinalStreamChunk(id: string, model: string, usage?: {
    prompt_tokens: number;
    completion_tokens: number;
    total_tokens: number;
}): ChatCompletionChunk;
/**
 * Format a chunk as SSE data
 */
export declare function formatSSE(chunk: ChatCompletionChunk): string;
/**
 * Format SSE done message
 */
export declare function formatSSEDone(): string;
export declare const DEFAULT_SAFETY_SETTINGS: {
    category: string;
    threshold: string;
}[];
//# sourceMappingURL=utils.d.ts.map