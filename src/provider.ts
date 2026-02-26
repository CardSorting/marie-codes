/**
 * GeminiProvider - OpenRouter-style AI Provider using Vertex AI
 * Provides an OpenAI-compatible interface for Gemini models
 */

import { VertexAI } from '@google-cloud/vertexai';
import {
    ChatCompletion,
    ChatCompletionChunk,
    ChatCompletionCreateParams,
    GeminiProviderConfig,
    StreamOptions
} from './types.js';
import {
    convertMessagesToVertex,
    convertVertexToChatCompletion,
    generateCompletionId,
    DEFAULT_SAFETY_SETTINGS
} from './utils.js';
import { getVertexModelId, DEFAULT_MODEL } from './models.js';

// ============================================
// Chat Completions API
// ============================================

export interface ChatCompletionsAPI {
    create(params: ChatCompletionCreateParams): Promise<ChatCompletion>;
    create(params: ChatCompletionCreateParams & { stream: true }): Promise<AsyncIterable<ChatCompletionChunk>>;
}

// ============================================
// Main Gemini Provider Class
// ============================================

export class GeminiProvider {
    private vertexAI: VertexAI;
    private projectId: string;
    private location: string;
    private modelCache: Map<string, ReturnType<typeof this.vertexAI.getGenerativeModel>> = new Map();

    public chat: ChatCompletionsAPI;

    constructor(config: GeminiProviderConfig) {
        this.projectId = config.projectId;
        this.location = config.location;

        this.vertexAI = new VertexAI({
            project: config.projectId,
            location: config.location
        });

        // Initialize chat completions API
        this.chat = {
            create: async (params: ChatCompletionCreateParams): Promise<any> => {
                if (params.stream) {
                    return this.createStreamCompletion(params);
                }
                return this.createNonStreamCompletion(params);
            }
        };
    }

    /**
     * Get or create a generative model instance
     */
    private getModel(modelId: string) {
        const vertexModelId = getVertexModelId(modelId);
        const cacheKey = vertexModelId;

        if (!this.modelCache.has(cacheKey)) {
            const model = this.vertexAI.getGenerativeModel({ model: vertexModelId });
            this.modelCache.set(cacheKey, model);
        }

        return this.modelCache.get(cacheKey)!;
    }

    /**
     * Build Vertex AI request from params
     */
    private buildRequest(params: ChatCompletionCreateParams) {
        const { contents, systemInstruction } = convertMessagesToVertex(params.messages);

        return {
            contents,
            generationConfig: {
                temperature: params.temperature,
                topP: params.top_p,
                maxOutputTokens: params.max_tokens,
                stopSequences: typeof params.stop === 'string' ? [params.stop] : params.stop,
                responseMimeType: params.response_format?.type === 'json_object' ? 'application/json' : undefined
            },
            safetySettings: DEFAULT_SAFETY_SETTINGS,
            systemInstruction: systemInstruction ? {
                role: 'system',
                parts: systemInstruction.parts
            } : undefined
        };
    }

    /**
     * Create a non-streaming chat completion
     */
    private async createNonStreamCompletion(
        params: ChatCompletionCreateParams
    ): Promise<ChatCompletion> {
        const modelId = params.model || DEFAULT_MODEL;
        const model = this.getModel(modelId);
        const request = this.buildRequest(params);

        const result = await model.generateContent(request as any);
        const response = await result.response;

        return convertVertexToChatCompletion(
            response as any,
            modelId
        );
    }

    /**
     * Create a streaming chat completion
     */
    private async createStreamCompletion(
        params: ChatCompletionCreateParams
    ): Promise<AsyncIterable<ChatCompletionChunk>> {
        const modelId = params.model || DEFAULT_MODEL;
        const model = this.getModel(modelId);
        const request = this.buildRequest(params);

        return this.streamCompletion(model, request, modelId);
    }

    /**
     * Stream a chat completion
     */
    private async *streamCompletion(
        model: ReturnType<typeof this.vertexAI.getGenerativeModel>,
        request: any,
        modelId: string
    ): AsyncIterable<ChatCompletionChunk> {
        const completionId = generateCompletionId();
        const created = Math.floor(Date.now() / 1000);

        try {
            const stream = await model.generateContentStream(request);

            for await (const chunk of stream.stream) {
                const text = chunk.candidates?.[0]?.content?.parts?.[0]?.text || '';

                if (text) {
                    yield {
                        id: completionId,
                        object: 'chat.completion.chunk',
                        created,
                        model: modelId,
                        choices: [{
                            index: 0,
                            delta: { content: text },
                            finish_reason: null
                        }]
                    };
                }
            }

            // Final chunk
            const usageMetadata = (await stream.response).usageMetadata;
            yield {
                id: completionId,
                object: 'chat.completion.chunk',
                created,
                model: modelId,
                choices: [{
                    index: 0,
                    delta: {},
                    finish_reason: 'stop'
                }],
                usage: usageMetadata ? {
                    prompt_tokens: usageMetadata.promptTokenCount || 0,
                    completion_tokens: usageMetadata.candidatesTokenCount || 0,
                    total_tokens: usageMetadata.totalTokenCount || 0
                } : undefined
            };
        } catch (error) {
            throw new Error(`Streaming failed: ${error instanceof Error ? error.message : String(error)}`);
        }
    }

    /**
     * Stream a completion with callbacks (alternative API)
     */
    async streamWithCallbacks(
        params: ChatCompletionCreateParams,
        options: StreamOptions
    ): Promise<void> {
        const modelId = params.model || DEFAULT_MODEL;
        const completionId = generateCompletionId();

        try {
            const stream = await this.createStreamCompletion(params);

            for await (const chunk of stream) {
                options.onChunk(chunk);
            }

            // Build final completion for callback
            const finalCompletion: ChatCompletion = {
                id: completionId,
                object: 'chat.completion',
                created: Math.floor(Date.now() / 1000),
                model: modelId,
                choices: [{
                    index: 0,
                    message: {
                        role: 'assistant',
                        content: ''
                    },
                    finish_reason: 'stop'
                }]
            };

            options.onComplete(finalCompletion);
        } catch (error) {
            options.onError(error instanceof Error ? error : new Error(String(error)));
        }
    }
}

// ============================================
// Factory Function
// ============================================

/**
 * Create a Gemini Provider instance
 */
export function createGeminiProvider(config?: Partial<GeminiProviderConfig>): GeminiProvider {
    return new GeminiProvider({
        projectId: config?.projectId || process.env.GOOGLE_CLOUD_PROJECT || 'dreambees-alchemist',
        location: config?.location || process.env.VERTEX_AI_LOCATION || 'us-central1',
        ...config
    });
}

// Default export
export default GeminiProvider;