/**
 * Model Service
 */

import { vertexAI, MODEL_MAPPING } from '../config.js';

// Model cache
const modelCache = new Map<string, ReturnType<typeof vertexAI.getGenerativeModel>>();

export function getVertexModel(modelAlias: string) {
    const vertexModelId = MODEL_MAPPING[modelAlias] || modelAlias;

    if (!modelCache.has(vertexModelId)) {
        const model = vertexAI.getGenerativeModel({ model: vertexModelId });
        modelCache.set(vertexModelId, model);
    }

    return modelCache.get(vertexModelId)!;
}
