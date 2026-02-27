/**
 * Model Service
 */
import { vertexAI, MODEL_MAPPING } from '../config.js';
import { createCloudflareProvider } from '../provider.js';
// Provider caches
const vertexCache = new Map();
let cloudflareProvider = null;
export function getVertexModel(modelAlias) {
    const vertexModelId = MODEL_MAPPING[modelAlias] || modelAlias;
    if (!vertexCache.has(vertexModelId)) {
        const model = vertexAI.getGenerativeModel({ model: vertexModelId });
        vertexCache.set(vertexModelId, model);
    }
    return vertexCache.get(vertexModelId);
}
export function getCloudflareProvider() {
    if (!cloudflareProvider) {
        cloudflareProvider = createCloudflareProvider({
            accountId: process.env.CLOUDFLARE_ACCOUNT_ID,
            apiToken: process.env.CLOUDFLARE_API_TOKEN
        });
    }
    return cloudflareProvider;
}
export function getProvider(modelAlias) {
    const modelId = MODEL_MAPPING[modelAlias] || modelAlias;
    if (modelId.startsWith('@cf/')) {
        return {
            type: 'cloudflare',
            instance: getCloudflareProvider(),
            modelId
        };
    }
    return {
        type: 'vertex',
        instance: getVertexModel(modelAlias),
        modelId
    };
}
//# sourceMappingURL=model.service.js.map