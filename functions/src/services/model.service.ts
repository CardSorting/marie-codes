/**
 * Model Service
 */

import { vertexAI, MODEL_MAPPING } from '../config.js';
import { createCloudflareProvider } from '../provider.js';

// Provider caches
const vertexCache = new Map<string, ReturnType<typeof vertexAI.getGenerativeModel>>();
let cloudflareProvider: any = null;

export function getVertexModel(modelAlias: string) {
    const vertexModelId = MODEL_MAPPING[modelAlias] || modelAlias;

    if (!vertexCache.has(vertexModelId)) {
        const model = vertexAI.getGenerativeModel({ model: vertexModelId });
        vertexCache.set(vertexModelId, model);
    }

    return vertexCache.get(vertexModelId)!;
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

export function getProvider(modelAlias: string) {
    const modelId = MODEL_MAPPING[modelAlias] || modelAlias;

    if (modelId.startsWith('@cf/')) {
        return {
            type: 'cloudflare' as const,
            instance: getCloudflareProvider(),
            modelId
        };
    }

    return {
        type: 'vertex' as const,
        instance: getVertexModel(modelAlias),
        modelId
    };
}
