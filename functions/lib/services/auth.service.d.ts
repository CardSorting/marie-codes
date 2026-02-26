/**
 * Authentication Service
 */
import { APIKeyData } from '../types.js';
export declare function validateAPIKey(authHeader: string | undefined): Promise<APIKeyData | null>;
export declare function getFirebaseUser(authHeader: string | undefined): Promise<string | null>;
