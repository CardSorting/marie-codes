/**
 * Model Configuration for MarieCoder AI Provider
 * Maps friendly model names to actual Vertex AI model IDs
 */

import { Model, ModelList } from './types.js';

// Model aliases - maps user-facing names to Vertex AI model IDs
export const MODEL_MAPPING: Record<string, string> = {
    // Gemini 3 series (Preview)
    'gemini-3-flash': 'gemini-3-flash-preview',
    'gemini-3.1-pro': 'gemini-3.1-pro-preview',

    // Alternative naming conventions
    'gemini-3-flash-latest': 'gemini-3-flash-preview',
    'gemini-3.1-pro-latest': 'gemini-3.1-pro-preview',

    // Direct Vertex AI model IDs (passthrough)
    'gemini-3-flash-preview': 'gemini-3-flash-preview',
    'gemini-3.1-pro-preview': 'gemini-3.1-pro-preview'
};

// Default model if none specified
export const DEFAULT_MODEL = 'gemini-3-flash';

// Model metadata for /v1/models endpoint
export const AVAILABLE_MODELS: Model[] = [
    {
        id: 'gemini-3-flash',
        name: 'Gemini 3 Flash',
        created: 1734393600, // Dec 17, 2025
        owned_by: 'google',
        context_length: 1048576,
        pricing: {
            prompt: '0.0000001',
            completion: '0.0000004'
        }
    },
    {
        id: 'gemini-3.1-pro',
        name: 'Gemini 3.1 Pro',
        created: 1739923200, // Feb 19, 2026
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