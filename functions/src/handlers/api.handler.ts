/**
 * Consolidated API Handler (Monolith) to save CPU quota
 */

import { https, logger } from 'firebase-functions/v2';
import express from 'express';
import { corsHandler as configCors } from '../config.js';

// Import handler logic (extracted from existing handlers)
import { chatCompletions } from './chat.handler.js';
import { createApiKey, listApiKeys, revokeApiKey } from './key.handler.js';
import { listModels, getModelDetails, listModelsWithDetails } from './model.handler.js';
import { getUsageAnalytics } from './usage.handler.js';
import { stripeWebhook } from './billing.handler.js';
import { getAuditLogs } from './audit.handler.js';

const app = express();

// Use the config CORS handler
app.use((req, res, next) => {
    configCors(req, res, next);
});

app.use(express.json());

// Mapping existing HTTPS handlers to Express routes
// Note: We strip the onRequest wrapper logic by calling the internal logic if possible, 
// but since they were originally https.onRequest, we might need to adapt them.
// For now, we will wrap the existing handlers to work within Express.

const wrapHandler = (handler: any) => async (req: express.Request, res: express.Response) => {
    try {
        // Firebase legacy handlers expect (req, res) directly
        return await handler(req, res);
    } catch (error) {
        logger.error('API Error:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};

// Routes
app.post('/createApiKey', wrapHandler(createApiKey));
app.get('/listApiKeys', wrapHandler(listApiKeys));
app.post('/revokeApiKey', wrapHandler(revokeApiKey));
app.get('/listModels', wrapHandler(listModels));
app.get('/getModelDetails', wrapHandler(getModelDetails));
app.get('/listModelsWithDetails', wrapHandler(listModelsWithDetails));
app.get('/getUsageAnalytics', wrapHandler(getUsageAnalytics));
app.get('/getAuditLogs', wrapHandler(getAuditLogs));
app.post('/stripeWebhook', wrapHandler(stripeWebhook));

// Health check
app.get('/health', (req, res) => res.json({ status: 'ok', service: 'mariecoder-api' }));

export const api = https.onRequest({
    memory: '512MiB',
    maxInstances: 10,
    cors: true
}, app);
