/**
 * Model Service
 */
import { vertexAI, MODEL_MAPPING } from '../config.js';
// Model cache
const modelCache = new Map();
export function getVertexModel(modelAlias) {
    const vertexModelId = MODEL_MAPPING[modelAlias] || modelAlias;
    if (!modelCache.has(vertexModelId)) {
        const model = vertexAI.getGenerativeModel({ model: vertexModelId });
        modelCache.set(vertexModelId, model);
    }
    return modelCache.get(vertexModelId);
}
//# sourceMappingURL=model.service.js.map