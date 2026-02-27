/**
 * GeminiProvider - OpenRouter-style AI Provider using Vertex AI
 * Provides an OpenAI-compatible interface for Gemini models
 */
import { ChatCompletion, ChatCompletionChunk, ChatCompletionCreateParams, GeminiProviderConfig, CloudflareProviderConfig, StreamOptions } from './types.js';
export interface ChatCompletionsAPI {
    create(params: ChatCompletionCreateParams): Promise<ChatCompletion>;
    create(params: ChatCompletionCreateParams & {
        stream: true;
    }): Promise<AsyncIterable<ChatCompletionChunk>>;
}
export declare class GeminiProvider {
    private vertexAI;
    private projectId;
    private location;
    private modelCache;
    chat: ChatCompletionsAPI;
    constructor(config: GeminiProviderConfig);
    /**
     * Get or create a generative model instance
     */
    private getModel;
    /**
     * Build Vertex AI request from params
     */
    private buildRequest;
    /**
     * Create a non-streaming chat completion
     */
    private createNonStreamCompletion;
    /**
     * Create a streaming chat completion
     */
    private createStreamCompletion;
    /**
     * Stream a chat completion
     */
    private streamCompletion;
    /**
     * Stream a completion with callbacks (alternative API)
     */
    streamWithCallbacks(params: ChatCompletionCreateParams, options: StreamOptions): Promise<void>;
}
export declare class CloudflareProvider {
    private accountId;
    private apiToken;
    chat: ChatCompletionsAPI;
    constructor(config: CloudflareProviderConfig);
    private createNonStreamCompletion;
    private createStreamCompletion;
}
/**
 * Create a Gemini Provider instance
 */
export declare function createGeminiProvider(config?: Partial<GeminiProviderConfig>): GeminiProvider;
/**
 * Create a Cloudflare Provider instance
 */
export declare function createCloudflareProvider(config?: Partial<CloudflareProviderConfig>): CloudflareProvider;
export default GeminiProvider;
