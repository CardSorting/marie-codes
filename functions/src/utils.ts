/**
 * Utility functions for MarieCoder AI Provider
 */

import {
    ChatMessage,
    ChatCompletion,
    ChatCompletionChunk,
    ChatCompletionChoice,
    ChatCompletionChunkChoice,
    VertexContent,
    VertexPart,
    VertexGenerateContentResponse
} from './types.js';

// ============================================
// ID Generation
// ============================================

let completionCounter = 0;

export function generateCompletionId(): string {
    completionCounter++;
    const timestamp = Date.now();
    const random = Math.random().toString(36).substring(2, 10);
    return `chatcmpl-${timestamp}-${random}-${completionCounter}`;
}

// ============================================
// Message Conversion (OpenAI -> Vertex AI)
// ============================================

/**
 * Convert OpenAI message content to Vertex AI parts
 */
function contentToParts(content: string | ChatMessage['content']): VertexPart[] {
    if (typeof content === 'string') {
        return [{ text: content }];
    }

    // Handle array of content parts
    const parts: VertexPart[] = [];

    for (const part of content) {
        if (part.type === 'text' && part.text) {
            parts.push({ text: part.text });
        } else if (part.type === 'image_url' && part.image_url) {
            const imageUrl = part.image_url.url;

            // Handle base64 data URLs
            if (imageUrl.startsWith('data:')) {
                const matches = imageUrl.match(/^data:([^;]+);base64,(.+)$/);
                if (matches) {
                    parts.push({
                        inlineData: {
                            mimeType: matches[1],
                            data: matches[2]
                        }
                    });
                }
            } else {
                // For URL images, we would need to fetch and convert to base64
                // Skipping remote URLs for now - only base64 data URLs are supported
            }
        }
    }

    return parts;
}

/**
 * Convert OpenAI role to Vertex AI role
 */
function mapRole(role: string): string {
    switch (role) {
        case 'system':
            return 'user'; // System messages become user messages with special formatting
        case 'assistant':
            return 'model';
        case 'user':
        case 'function':
        case 'tool':
        default:
            return 'user';
    }
}

/**
 * Convert OpenAI messages to Vertex AI content format
 */
export function convertMessagesToVertex(
    messages: ChatMessage[],
    systemInstruction?: string
): { contents: VertexContent[]; systemInstruction?: VertexContent } {
    const contents: VertexContent[] = [];
    let systemPrompt = systemInstruction;

    // Extract system message if present
    const systemMessage = messages.find(m => m.role === 'system');
    if (systemMessage && typeof systemMessage.content === 'string') {
        systemPrompt = systemMessage.content;
    }

    // Convert non-system messages
    for (const message of messages) {
        if (message.role === 'system') continue;

        const role = mapRole(message.role);
        const parts = contentToParts(message.content);

        if (parts.length > 0) {
            contents.push({ role, parts });
        }
    }

    const result: { contents: VertexContent[]; systemInstruction?: VertexContent } = { contents };

    if (systemPrompt) {
        result.systemInstruction = {
            role: 'user',
            parts: [{ text: systemPrompt }]
        };
    }

    return result;
}

// ============================================
// Response Conversion (Vertex AI -> OpenAI)
// ============================================

/**
 * Convert Vertex AI response to OpenAI ChatCompletion format
 */
export function convertVertexToChatCompletion(
    response: VertexGenerateContentResponse,
    model: string
): ChatCompletion {
    const id = generateCompletionId();
    const created = Math.floor(Date.now() / 1000);

    const choices: ChatCompletionChoice[] = response.candidates.map((candidate, index) => ({
        index,
        message: {
            role: 'assistant',
            content: candidate.content.parts
                .map(p => p.text || '')
                .join('')
        },
        finish_reason: mapFinishReason(candidate.finishReason)
    }));

    const completion: ChatCompletion = {
        id,
        object: 'chat.completion',
        created,
        model,
        choices
    };

    if (response.usageMetadata) {
        completion.usage = {
            prompt_tokens: response.usageMetadata.promptTokenCount,
            completion_tokens: response.usageMetadata.candidatesTokenCount,
            total_tokens: response.usageMetadata.totalTokenCount
        };
    }

    return completion;
}

/**
 * Map Vertex AI finish reason to OpenAI finish reason
 */
function mapFinishReason(reason: string): ChatCompletionChoice['finish_reason'] {
    switch (reason) {
        case 'STOP':
            return 'stop';
        case 'MAX_TOKENS':
            return 'length';
        case 'SAFETY':
            return 'content_filter';
        case 'RECITATION':
            return 'content_filter';
        default:
            return 'stop';
    }
}

/**
 * Create a streaming chunk
 */
export function createStreamChunk(
    id: string,
    model: string,
    content: string,
    finishReason: ChatCompletionChunkChoice['finish_reason'] = null
): ChatCompletionChunk {
    return {
        id,
        object: 'chat.completion.chunk',
        created: Math.floor(Date.now() / 1000),
        model,
        choices: [{
            index: 0,
            delta: { content },
            finish_reason: finishReason
        }]
    };
}

/**
 * Create the final streaming chunk
 */
export function createFinalStreamChunk(
    id: string,
    model: string,
    usage?: { prompt_tokens: number; completion_tokens: number; total_tokens: number }
): ChatCompletionChunk {
    return {
        id,
        object: 'chat.completion.chunk',
        created: Math.floor(Date.now() / 1000),
        model,
        choices: [{
            index: 0,
            delta: {},
            finish_reason: 'stop'
        }],
        usage
    };
}

// ============================================
// SSE Formatting for Streaming
// ============================================

/**
 * Format a chunk as SSE data
 */
export function formatSSE(chunk: ChatCompletionChunk): string {
    return `data: ${JSON.stringify(chunk)}\n\n`;
}

/**
 * Format SSE done message
 */
export function formatSSEDone(): string {
    return 'data: [DONE]\n\n';
}

// ============================================
// Safety Settings
// ============================================

export const DEFAULT_SAFETY_SETTINGS = [
    { category: 'HARM_CATEGORY_HARASSMENT', threshold: 'BLOCK_ONLY_HIGH' },
    { category: 'HARM_CATEGORY_HATE_SPEECH', threshold: 'BLOCK_ONLY_HIGH' },
    { category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT', threshold: 'BLOCK_ONLY_HIGH' },
    { category: 'HARM_CATEGORY_DANGEROUS_CONTENT', threshold: 'BLOCK_ONLY_HIGH' }
];