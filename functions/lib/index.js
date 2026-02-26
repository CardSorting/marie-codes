/**
 * MarieCoder AI Provider - Firebase Functions
 * OpenRouter-style REST API for Vertex AI Gemini models
 */
// Export Handlers
export { chatCompletions } from './handlers/chat.handler.js';
export { createApiKey, listApiKeys, revokeApiKey } from './handlers/key.handler.js';
export { listModels, getModelDetails, listModelsWithDetails } from './handlers/model.handler.js';
export { processUsageTracking } from './handlers/task.handler.js';
export { stripeWebhook } from './handlers/billing.handler.js';
export { getUsageAnalytics } from './handlers/usage.handler.js';
//# sourceMappingURL=index.js.map