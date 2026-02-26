/**
 * Authentication Service
 */
import { auth, db } from '../config.js';
import { logger } from 'firebase-functions';
import { getUserPlan } from './usage.service.js';
export async function validateAPIKey(authHeader) {
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return null;
    }
    const apiKey = authHeader.substring(7);
    try {
        const keyDoc = await db.collection('mariecoder_apikeys').doc(apiKey).get();
        if (!keyDoc.exists) {
            return null;
        }
        const keyData = keyDoc.data();
        if (!keyData.active) {
            return null;
        }
        const planInfo = await getUserPlan(keyData.userId);
        return {
            ...keyData,
            planInfo
        };
    }
    catch (error) {
        logger.error('API key validation error:', error);
        return null;
    }
}
export async function getFirebaseUser(authHeader) {
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return null;
    }
    const idToken = authHeader.substring(7);
    try {
        const decodedToken = await auth.verifyIdToken(idToken);
        return decodedToken.uid;
    }
    catch (error) {
        logger.error('Token verification failed:', error);
        return null;
    }
}
//# sourceMappingURL=auth.service.js.map