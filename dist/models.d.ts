/**
 * Model Configuration for MarieCoder AI Provider
 * Maps friendly model names to actual Vertex AI model IDs
 */
import { Model, ModelList } from './types.js';
export declare const MODEL_MAPPING: Record<string, string>;
export declare const DEFAULT_MODEL = "gemini-3-flash";
export declare const AVAILABLE_MODELS: Model[];
export declare function getVertexModelId(modelAlias: string): string;
export declare function getModelMetadata(modelId: string): Model | undefined;
export declare function listModels(): ModelList;
//# sourceMappingURL=models.d.ts.map