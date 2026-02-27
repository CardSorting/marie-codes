/**
 * Model Service
 */
export declare function getVertexModel(modelAlias: string): import("@google-cloud/vertexai").GenerativeModel;
export declare function getCloudflareProvider(): any;
export declare function getProvider(modelAlias: string): {
    type: "cloudflare";
    instance: any;
    modelId: string;
} | {
    type: "vertex";
    instance: import("@google-cloud/vertexai").GenerativeModel;
    modelId: string;
};
