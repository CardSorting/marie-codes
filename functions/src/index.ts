/**
 * MarieCoder AI Provider - Firebase Functions
 * OpenRouter-style REST API for Vertex AI Gemini models
 */

// Export Standalone High-Traffic Handlers
export { chatCompletions } from './handlers/chat.handler.js';

// Export Consolidated API (Monolith)
export { api } from './handlers/api.handler.js';

// Export Task Handlers (Cannot be consolidated into Express easily)
export { processUsageTracking } from './handlers/task.handler.js';

