/**
 * MarieCoder AI Provider
 * OpenRouter-style interface for Vertex AI Gemini models
 * 
 * @example
 * ```typescript
 * import { createGeminiProvider } from 'mariecoder';
 * 
 * const provider = createGeminiProvider();
 * 
 * // Non-streaming
 * const completion = await provider.chat.completions.create({
 *   model: 'gemini-3-flash',
 *   messages: [{ role: 'user', content: 'Hello!' }]
 * });
 * 
 * // Streaming
 * for await (const chunk of await provider.chat.completions.create({
 *   model: 'gemini-3-pro',
 *   messages: [{ role: 'user', content: 'Tell me a story' }],
 *   stream: true
 * })) {
 *   process.stdout.write(chunk.choices[0]?.delta?.content || '');
 * }
 * ```
 */

// Main Provider
export { GeminiProvider, createGeminiProvider, ChatCompletionsAPI } from './provider.js';

// Types
export {
    Model,
    ModelList,
    MessageRole,
    ContentPart,
    ChatMessage,
    ChatCompletion,
    ChatCompletionChunk,
    ChatCompletionChoice,
    ChatCompletionChunkChoice,
    ChatCompletionUsage,
    ChatCompletionCreateParams,
    GeminiProviderConfig,
    StreamCallback,
    StreamOptions
} from './types.js';

// Model utilities
export {
    MODEL_MAPPING,
    DEFAULT_MODEL,
    AVAILABLE_MODELS,
    getVertexModelId,
    getModelMetadata,
    listModels
} from './models.js';

// Utility functions
export {
    generateCompletionId,
    convertMessagesToVertex,
    convertVertexToChatCompletion,
    createStreamChunk,
    createFinalStreamChunk,
    formatSSE,
    formatSSEDone,
    DEFAULT_SAFETY_SETTINGS
} from './utils.js';

// Default export
import { createGeminiProvider } from './provider.js';
export default createGeminiProvider;