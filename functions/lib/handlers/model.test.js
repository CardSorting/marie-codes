import { describe, it, expect, vi } from 'vitest';
import { listModels } from './model.handler.js';
// Mock Firebase Functions
vi.mock('firebase-functions', () => ({
    https: {
        onRequest: vi.fn((handler) => handler)
    }
}));
// Mock config
vi.mock('../config.js', () => ({
    corsHandler: vi.fn((req, res, callback) => callback()),
    AVAILABLE_MODELS: [
        { id: 'test-model', name: 'Test Model' }
    ]
}));
describe('Model Handlers', () => {
    it('listModels should return models array', () => {
        const req = {};
        const res = {
            json: vi.fn()
        };
        // Since listModels is wrapped in onRequest, we call it as a regular function for unit testing
        // Note: onRequest returns a function that takes (req, res)
        listModels(req, res);
        expect(res.json).toHaveBeenCalledWith({
            object: 'list',
            data: [{ id: 'test-model', name: 'Test Model' }]
        });
    });
});
//# sourceMappingURL=model.test.js.map