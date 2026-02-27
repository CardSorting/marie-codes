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
    CloudflareProviderConfig,
    StreamOptions
} from './types.js';
import {
    convertMessagesToVertex,
    convertVertexToChatCompletion,
    generateCompletionId,
    DEFAULT_SAFETY_SETTINGS,
    createStreamChunk,
    createFinalStreamChunk
} from './utils.js';
import { getVertexModelId, DEFAULT_MODEL } from './models.js';

// ============================================
// Chat Completions API
// ============================================

export interface ChatCompletionsAPI {
    create(params: ChatCompletionCreateParams & { stream: true }): Promise<AsyncIterable<ChatCompletionChunk>>;
    create(params: ChatCompletionCreateParams & { stream?: false }): Promise<ChatCompletion>;
    create(params: ChatCompletionCreateParams): Promise<ChatCompletion | AsyncIterable<ChatCompletionChunk>>;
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
// Cloudflare Provider Class
// ============================================

export class CloudflareProvider {
    private accountId: string;
    private apiToken: string;
    public chat: ChatCompletionsAPI;

    constructor(config: CloudflareProviderConfig) {
        this.accountId = config.accountId;
        this.apiToken = config.apiToken;

        this.chat = {
            create: async (params: ChatCompletionCreateParams): Promise<any> => {
                if (params.stream) {
                    return this.createStreamCompletion(params);
                }
                return this.createNonStreamCompletion(params);
            }
        };
    }

    private async createNonStreamCompletion(params: ChatCompletionCreateParams): Promise<ChatCompletion> {
        const modelId = params.model || '@cf/zai-org/glm-4.7-flash';
        const url = `https://api.cloudflare.com/client/v4/accounts/${this.accountId}/ai/run/${modelId}`;

        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${this.apiToken}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                messages: params.messages.map(m => ({
                    role: m.role,
                    content: typeof m.content === 'string' ? m.content : m.content[0].text
                })),
                temperature: params.temperature,
                max_tokens: params.max_tokens,
                top_p: params.top_p
            })
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(`Cloudflare API error: ${JSON.stringify(error)}`);
        }

        const result = (await response.json()) as any;
        const completionId = generateCompletionId();

        // Cloudflare can return either a simple { response: "..." } or an OpenAI-compatible { choices: [...] }
        let content = '';
        if (result.result.choices && result.result.choices.length > 0) {
            content = result.result.choices[0].message.content;
        } else if (result.result.response) {
            content = result.result.response;
        }

        return {
            id: completionId,
            object: 'chat.completion',
            created: Math.floor(Date.now() / 1000),
            model: modelId,
            choices: [{
                index: 0,
                message: { role: 'assistant', content },
                finish_reason: 'stop'
            }],
            usage: result.result.usage ? {
                prompt_tokens: result.result.usage.prompt_tokens,
                completion_tokens: result.result.usage.completion_tokens,
                total_tokens: result.result.usage.total_tokens
            } : undefined
        };
    }

    private async *createStreamCompletion(params: ChatCompletionCreateParams): AsyncIterable<ChatCompletionChunk> {
        const modelId = params.model || '@cf/zai-org/glm-4.7-flash';
        const url = `https://api.cloudflare.com/client/v4/accounts/${this.accountId}/ai/run/${modelId}`;
        const completionId = generateCompletionId();

        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${this.apiToken}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                messages: params.messages.map(m => ({
                    role: m.role,
                    content: typeof m.content === 'string' ? m.content : m.content[0].text
                })),
                temperature: params.temperature,
                max_tokens: params.max_tokens,
                top_p: params.top_p,
                stream: true
            })
        });

        if (!response.ok) {
            const error = (await response.json()) as any;
            throw new Error(`Cloudflare API error: ${JSON.stringify(error)}`);
        }

        const reader = response.body?.getReader();
        if (!reader) throw new Error('Failed to get reader from response body');

        const decoder = new TextDecoder();
        let buffer = '';

        try {
            while (true) {
                const { done, value } = await reader.read();
                if (done) break;

                buffer += decoder.decode(value, { stream: true });
                const lines = buffer.split('\n');
                buffer = lines.pop() || '';

                for (const line of lines) {
                    const trimmedLine = line.trim();
                    if (!trimmedLine) continue;

                    let data = trimmedLine;
                    if (data.startsWith('data: ')) {
                        data = data.slice(6);
                    }

                    if (data === '[DONE]') continue;

                    try {
                        const json = JSON.parse(data);
                        
                        // Handle both OpenAI-compatible and simple formats
                        let text = '';
                        if (json.choices && json.choices.length > 0 && json.choices[0].delta) {
                            text = json.choices[0].delta.content || '';
                        } else if (json.response) {
                            text = json.response;
                        }

                        if (text) {
                            yield createStreamChunk(completionId, modelId, text);
                        }
                    } catch (e) {
                        // Ignore parse errors from partial chunks or non-JSON lines
                    }
                }
            }
            yield createFinalStreamChunk(completionId, modelId);
        } finally {
            reader.releaseLock();
        }
    }
}

// ============================================
// Factory Functions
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

/**
 * Create a Cloudflare Provider instance
 */
export function createCloudflareProvider(config?: Partial<CloudflareProviderConfig>): CloudflareProvider {
    return new CloudflareProvider({
        accountId: config?.accountId || process.env.CLOUDFLARE_ACCOUNT_ID || '',
        apiToken: config?.apiToken || process.env.CLOUDFLARE_API_TOKEN || '',
        ...config
    });
}

// Default export
export default GeminiProvider;