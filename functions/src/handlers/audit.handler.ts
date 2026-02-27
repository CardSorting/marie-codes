/**
 * Audit Log Handler
 */

import { https, logger } from 'firebase-functions';
import { db, corsHandler } from '../config.js';
import { validateAPIKey } from '../services/auth.service.js';

export const getAuditLogs = https.onRequest(async (req, res) => {
    corsHandler(req, res, async () => {
        const apiKeyData = await validateAPIKey(req.headers.authorization);
        if (!apiKeyData) {
            res.status(401).json({ error: 'Invalid or missing API key' });
            return;
        }

        try {
            const logsSnapshot = await db.collection('mariecoder_audit_logs')
                .where('userId', '==', apiKeyData.userId)
                .orderBy('timestamp', 'desc')
                .limit(20)
                .get();

            const logs = logsSnapshot.docs.map(doc => {
                const data = doc.data();
                return {
                    id: doc.id,
                    ...data,
                    timestamp: data.timestamp?.toDate ? data.timestamp.toDate().toISOString() : data.timestamp
                };
            });

            res.json(logs);
        } catch (error) {
            logger.error('Failed to fetch audit logs:', error);
            res.status(500).json({ error: 'Internal server error' });
        }
    });
});
