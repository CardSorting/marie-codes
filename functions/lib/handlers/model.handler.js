/**
 * Model Metadata Handlers
 */
import { https } from 'firebase-functions';
import { corsHandler, AVAILABLE_MODELS } from '../config.js';
export const listModels = https.onRequest((req, res) => {
    corsHandler(req, res, () => {
        res.json({ object: 'list', data: AVAILABLE_MODELS });
    });
});
export const getModelDetails = https.onRequest(async (req, res) => {
    corsHandler(req, res, () => {
        const modelId = req.query.model;
        if (!modelId) {
            res.status(400).json({ error: { message: 'Model ID is required', type: 'validation_error' } });
            return;
        }
        const model = AVAILABLE_MODELS.find(m => m.id === modelId);
        if (!model) {
            res.status(404).json({ error: { message: 'Model not found', type: 'not_found' } });
            return;
        }
        res.json(model);
    });
});
export const listModelsWithDetails = https.onRequest((req, res) => {
    corsHandler(req, res, () => {
        res.json({ object: 'list', data: AVAILABLE_MODELS });
    });
});
//# sourceMappingURL=model.handler.js.map