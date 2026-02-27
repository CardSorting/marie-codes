/**
 * Utility functions for MarieCoder AI Provider
 */
// ============================================
// ID Generation
// ============================================
let completionCounter = 0;
export function generateCompletionId() {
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
function contentToParts(content) {
    if (typeof content === 'string') {
        return [{ text: content }];
    }
    // Handle array of content parts
    const parts = [];
    for (const part of content) {
        if (part.type === 'text' && part.text) {
            parts.push({ text: part.text });
        }
        else if (part.type === 'image_url' && part.image_url) {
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
            }
            else {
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
function mapRole(role) {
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
export function convertMessagesToVertex(messages, systemInstruction) {
    const contents = [];
    let systemPrompt = systemInstruction;
    // Extract system message if present
    const systemMessage = messages.find(m => m.role === 'system');
    if (systemMessage && typeof systemMessage.content === 'string') {
        systemPrompt = systemMessage.content;
    }
    // Convert non-system messages
    for (const message of messages) {
        if (message.role === 'system')
            continue;
        const role = mapRole(message.role);
        const parts = contentToParts(message.content);
        if (parts.length > 0) {
            contents.push({ role, parts });
        }
    }
    const result = { contents };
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
export function convertVertexToChatCompletion(response, model) {
    const id = generateCompletionId();
    const created = Math.floor(Date.now() / 1000);
    const choices = response.candidates.map((candidate, index) => ({
        index,
        message: {
            role: 'assistant',
            content: candidate.content.parts
                .map(p => p.text || '')
                .join('')
        },
        finish_reason: mapFinishReason(candidate.finishReason)
    }));
    const completion = {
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
function mapFinishReason(reason) {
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
export function createStreamChunk(id, model, content, finishReason = null) {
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
export function createFinalStreamChunk(id, model, usage) {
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
export function formatSSE(chunk) {
    return `data: ${JSON.stringify(chunk)}\n\n`;
}
/**
 * Format SSE done message
 */
export function formatSSEDone() {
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
//# sourceMappingURL=utils.js.map