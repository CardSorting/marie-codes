/**
 * API Key Handlers
 */
import { https, logger } from 'firebase-functions';
import { db, corsHandler, FieldValue } from '../config.js';
import { getFirebaseUser } from '../services/auth.service.js';
import { generateAPIKey, hashAPIKey } from '../utils/security.js';
export const createApiKey = https.onRequest(async (req, res) => {
    corsHandler(req, res, async () => {
        const userId = await getFirebaseUser(req.headers.authorization);
        if (!userId) {
            res.status(401).json({ error: { message: 'Unauthorized', type: 'auth_error' } });
            return;
        }
        const { name } = req.body;
        if (!name || typeof name !== 'string') {
            res.status(400).json({ error: { message: 'Name is required', type: 'validation_error' } });
            return;
        }
        try {
            const apiKey = generateAPIKey();
            const keyId = hashAPIKey(apiKey);
            const keyData = {
                id: keyId,
                name: name.trim(),
                userId,
                active: true,
                createdAt: FieldValue.serverTimestamp(),
                lastUsed: null,
                prefix: apiKey.substring(0, 10) + '****',
                rateLimit: { requestsPerMinute: 60, requestsPerDay: 10000 }
            };
            await db.collection('mariecoder_apikeys').doc(apiKey).set(keyData);
            res.status(201).json({ key: apiKey, id: keyId, name: name.trim(), prefix: keyData.prefix, createdAt: new Date().toISOString() });
        }
        catch (error) {
            logger.error('Failed to create API key:', error);
            res.status(500).json({ error: { message: 'Server error', type: 'server_error' } });
        }
    });
});
export const listApiKeys = https.onRequest(async (req, res) => {
    corsHandler(req, res, async () => {
        const userId = await getFirebaseUser(req.headers.authorization);
        if (!userId) {
            res.status(401).json({ error: { message: 'Unauthorized', type: 'auth_error' } });
            return;
        }
        try {
            const keysSnapshot = await db.collection('mariecoder_apikeys')
                .where('userId', '==', userId)
                .orderBy('createdAt', 'desc')
                .get();
            const keys = keysSnapshot.docs.map(doc => {
                const data = doc.data();
                return {
                    id: data.id,
                    name: data.name,
                    prefix: data.prefix,
                    active: data.active,
                    createdAt: data.createdAt?.toDate?.()?.toISOString() || new Date().toISOString(),
                    lastUsed: data.lastUsed?.toDate?.()?.toISOString() || null
                };
            });
            res.json(keys);
        }
        catch (error) {
            logger.error('Failed to list API keys:', error);
            res.status(500).json({ error: { message: 'Server error', type: 'server_error' } });
        }
    });
});
export const revokeApiKey = https.onRequest(async (req, res) => {
    corsHandler(req, res, async () => {
        const userId = await getFirebaseUser(req.headers.authorization);
        if (!userId) {
            res.status(401).json({ error: { message: 'Unauthorized', type: 'auth_error' } });
            return;
        }
        const { keyId } = req.body;
        if (!keyId) {
            res.status(400).json({ error: { message: 'Key ID is required', type: 'validation_error' } });
            return;
        }
        try {
            const keysSnapshot = await db.collection('mariecoder_apikeys')
                .where('id', '==', keyId)
                .where('userId', '==', userId)
                .limit(1)
                .get();
            if (keysSnapshot.empty) {
                res.status(404).json({ error: { message: 'Not found', type: 'not_found' } });
                return;
            }
            await keysSnapshot.docs[0].ref.delete();
            res.json({ success: true, message: 'Revoked' });
        }
        catch (error) {
            logger.error('Failed to revoke API key:', error);
            res.status(500).json({ error: { message: 'Server error', type: 'server_error' } });
        }
    });
});
//# sourceMappingURL=key.handler.js.map