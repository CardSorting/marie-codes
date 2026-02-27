/**
 * Global Configuration and Service Initialization
 */
import { FieldValue } from 'firebase-admin/firestore';
import { VertexAI } from '@google-cloud/vertexai';
import cors from 'cors';
export declare const db: FirebaseFirestore.Firestore;
export { FieldValue };
export declare const auth: import("firebase-admin/auth").Auth;
export declare const queue: import("firebase-admin/functions").Functions;
export declare const vertexAI: VertexAI;
export declare const corsHandler: (req: cors.CorsRequest, res: {
    statusCode?: number | undefined;
    setHeader(key: string, value: string): any;
    end(): any;
}, next: (err?: any) => any) => void;
export declare const MODEL_MAPPING: Record<string, string>;
export declare const PLAN_LIMITS: {
    free: {
        name: string;
        creditsPer5h: number;
        resetIntervalHours: number;
    };
    pro: {
        name: string;
        creditsPer5h: number;
        resetIntervalHours: number;
    };
    max: {
        name: string;
        creditsPer5h: number;
        resetIntervalHours: number;
    };
    team: {
        name: string;
        creditsPer5h: number;
        resetIntervalHours: number;
    };
};
export declare const CREDIT_WEIGHTS: Record<string, number>;
export declare const TIER_MODELS: {
    free: string[];
    pro: string[];
    max: string[];
    team: string[];
};
export declare const AVAILABLE_MODELS: {
    id: string;
    name: string;
    created: number;
    owned_by: string;
    context_length: number;
    pricing: {
        prompt: string;
        completion: string;
    };
}[];
export declare const MODEL_PRICING: Record<string, {
    prompt: number;
    completion: number;
}>;
