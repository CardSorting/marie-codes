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
export { GeminiProvider, createGeminiProvider, ChatCompletionsAPI } from './provider.js';
export { Model, ModelList, MessageRole, ContentPart, ChatMessage, ChatCompletion, ChatCompletionChunk, ChatCompletionChoice, ChatCompletionChunkChoice, ChatCompletionUsage, ChatCompletionCreateParams, GeminiProviderConfig, StreamCallback, StreamOptions } from './types.js';
export { MODEL_MAPPING, DEFAULT_MODEL, AVAILABLE_MODELS, getVertexModelId, getModelMetadata, listModels } from './models.js';
export { generateCompletionId, convertMessagesToVertex, convertVertexToChatCompletion, createStreamChunk, createFinalStreamChunk, formatSSE, formatSSEDone, DEFAULT_SAFETY_SETTINGS } from './utils.js';
import { createGeminiProvider } from './provider.js';
export default createGeminiProvider;
//# sourceMappingURL=index.d.ts.map