import { describe, it, expect, vi, beforeEach } from 'vitest';
import { chatCompletions } from './chat.handler.js';

// Mock Firebase Functions
vi.mock('firebase-functions', () => ({
    https: {
        onRequest: vi.fn((handler) => handler)
    },
    logger: {
        info: vi.fn(),
        warn: vi.fn(),
        error: vi.fn()
    }
}));

// Mock config
vi.mock('../config.js', () => ({
    corsHandler: vi.fn((req, res, callback) => callback()),
    queue: {},
    PLAN_LIMITS: {
        free: { name: 'Initiate', creditsPer5h: 150000, resetIntervalHours: 5 }
    },
    CREDIT_WEIGHTS: {
        'gemini-3-flash': 1
    }
}));

// Mock services
vi.mock('../services/auth.service.js', () => ({
    validateAPIKey: vi.fn()
}));

vi.mock('../services/model.service.js', () => ({
    getVertexModel: vi.fn(),
    getProvider: vi.fn()
}));

vi.mock('../services/usage.service.js', () => ({
    checkQuota: vi.fn(),
    getUserPlan: vi.fn(),
    trackUsage: vi.fn()
}));

vi.mock('../services/wallet.service.js', () => ({
    getWallet: vi.fn(),
    reserveCredits: vi.fn()
}));

// Import mocked services to set return values
import { validateAPIKey } from '../services/auth.service.js';
import { getProvider } from '../services/model.service.js';
import { checkQuota, getUserPlan } from '../services/usage.service.js';
import { getWallet } from '../services/wallet.service.js';

describe('Chat Handler', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('should return a successful completion for Gemini', async () => {
        // Mock Auth
        (validateAPIKey as any).mockResolvedValue({ userId: 'user123' });

        // Mock Quota
        (checkQuota as any).mockResolvedValue({ allowed: true });
        (getUserPlan as any).mockResolvedValue({ tier: 'free' });
        (getWallet as any).mockResolvedValue({ balance: 1000 });

        // Mock Provider (Vertex)
        const mockResponse = {
            response: Promise.resolve({
                candidates: [{ content: { parts: [{ text: 'Hello from Gemini!' }] } }],
                usageMetadata: { promptTokenCount: 10, candidatesTokenCount: 5 }
            })
        };
        const mockVertexInstance = {
            generateContent: vi.fn().mockResolvedValue(mockResponse)
        };
        (getProvider as any).mockReturnValue({
            type: 'vertex',
            instance: mockVertexInstance,
            modelId: 'gemini-3-flash-preview'
        });

        const req = {
            headers: { authorization: 'Bearer test-key' },
            body: {
                model: 'gemini-3-flash',
                messages: [{ role: 'user', content: 'Hi' }]
            }
        } as any;

        const res = {
            status: vi.fn().mockReturnThis(),
            json: vi.fn(),
            setHeader: vi.fn(),
        } as any;

        await chatCompletions(req, res);

        expect(res.json).toHaveBeenCalledWith(expect.objectContaining({
            object: 'chat.completion',
            choices: expect.arrayContaining([
                expect.objectContaining({
                    message: { role: 'assistant', content: 'Hello from Gemini!' }
                })
            ]),
            usage: {
                prompt_tokens: 10,
                completion_tokens: 5,
                total_tokens: 15
            }
        }));
    });

    it('should return 401 if API key is invalid', async () => {
        (validateAPIKey as any).mockResolvedValue(null);

        const req = {
            headers: { authorization: 'Bearer invalid-key' },
            body: {}
        } as any;

        const res = {
            status: vi.fn().mockReturnThis(),
            json: vi.fn()
        } as any;

        await chatCompletions(req, res);

        expect(res.status).toHaveBeenCalledWith(401);
        expect(res.json).toHaveBeenCalledWith(expect.objectContaining({
            error: expect.objectContaining({ code: 'invalid_api_key' })
        }));
    });

    it('should return 403 if quota is exceeded', async () => {
        (validateAPIKey as any).mockResolvedValue({ userId: 'user123' });
        (checkQuota as any).mockResolvedValue({ allowed: false, reason: 'Quota exceeded' });

        const req = {
            headers: { authorization: 'Bearer test-key' },
            body: {
                model: 'gemini-3-flash',
                messages: [{ role: 'user', content: 'Hi' }]
            }
        } as any;

        const res = {
            status: vi.fn().mockReturnThis(),
            json: vi.fn()
        } as any;

        await chatCompletions(req, res);

        expect(res.status).toHaveBeenCalledWith(403);
        expect(res.json).toHaveBeenCalledWith(expect.objectContaining({
            error: expect.objectContaining({ code: 'quota_exceeded' })
        }));
    });
});
