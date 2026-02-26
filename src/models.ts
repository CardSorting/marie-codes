/**
 * Model Configuration for MarieCoder AI Provider
 * Maps friendly model names to actual Vertex AI model IDs
 */

import { Model, ModelList } from './types.js';

// Model aliases - maps user-facing names to Vertex AI model IDs
export const MODEL_MAPPING: Record<string, string> = {
    // Gemini 3 series (Preview)
    'gemini-3-flash': 'gemini-3-flash-preview',
    'gemini-3-pro': 'gemini-3-pro-preview',

    // Alternative naming conventions
    'gemini-3-flash-latest': 'gemini-3-flash-preview',
    'gemini-3-pro-latest': 'gemini-3-pro-preview',

    // Direct Vertex AI model IDs (passthrough)
    'gemini-3-flash-preview': 'gemini-3-flash-preview',
    'gemini-3-pro-preview': 'gemini-3-pro-preview',
    'gemini-2.5-flash': 'gemini-2.5-flash-preview-05-20',
    'gemini-2.5-pro': 'gemini-2.5-pro-preview-05-06',
    'gemini-2.5-flash-preview': 'gemini-2.5-flash-preview-05-20',
    'gemini-2.5-pro-preview': 'gemini-2.5-pro-preview-05-06',
};

// Default model if none specified
export const DEFAULT_MODEL = 'gemini-3-flash';

// Model metadata for /v1/models endpoint
export const AVAILABLE_MODELS: Model[] = [
    {
        id: 'gemini-3-flash',
        name: 'Gemini 3 Flash',
        created: 1704067200, // Jan 1, 2024
        owned_by: 'google',
        context_length: 1048576,
        pricing: {
            prompt: '0.0000001',
            completion: '0.0000004'
        }
    },
    {
        id: 'gemini-3-pro',
        name: 'Gemini 3 Pro',
        created: 1704067200,
        owned_by: 'google',
        context_length: 1048576,
        pricing: {
            prompt: '0.00000125',
            completion: '0.000005'
        }
    },
    {
        id: 'gemini-2.5-flash',
        name: 'Gemini 2.5 Flash',
        created: 1704067200,
        owned_by: 'google',
        context_length: 1048576,
        pricing: {
            prompt: '0.0000001',
            completion: '0.0000004'
        }
    },
    {
        id: 'gemini-2.5-pro',
        name: 'Gemini 2.5 Pro',
        created: 1704067200,
        owned_by: 'google',
        context_length: 1048576,
        pricing: {
            prompt: '0.00000125',
            completion: '0.000005'
        }
    }
];

// Get the actual Vertex AI model ID from an alias
export function getVertexModelId(modelAlias: string): string {
    return MODEL_MAPPING[modelAlias] || modelAlias;
}

// Get model metadata
export function getModelMetadata(modelId: string): Model | undefined {
    return AVAILABLE_MODELS.find(m => m.id === modelId);
}

// Get all available models in OpenAI format
export function listModels(): ModelList {
    return {
        object: 'list',
        data: AVAILABLE_MODELS
    };
}