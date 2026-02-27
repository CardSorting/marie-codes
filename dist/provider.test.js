import { describe, it, expect, vi, beforeEach } from 'vitest';
import { createGeminiProvider } from './provider.js';
// Mock VertexAI
vi.mock('@google-cloud/vertexai', () => {
    return {
        VertexAI: vi.fn().mockImplementation(() => ({
            getGenerativeModel: vi.fn().mockReturnValue({
                generateContent: vi.fn().mockResolvedValue({
                    response: {
                        candidates: [{
                                content: {
                                    parts: [{ text: 'Hello from mock!' }]
                                }
                            }],
                        usageMetadata: {
                            promptTokenCount: 10,
                            candidatesTokenCount: 5,
                            totalTokenCount: 15
                        }
                    }
                })
            })
        }))
    };
});
describe('GeminiProvider', () => {
    let provider;
    beforeEach(() => {
        provider = createGeminiProvider({
            projectId: 'test-project',
            location: 'us-central1'
        });
    });
    it('should be initialized correctly', () => {
        expect(provider).toBeDefined();
        expect(provider.chat).toBeDefined();
    });
    it('should create a non-streaming completion', async () => {
        const response = await provider.chat.create({
            model: 'gemini-1.5-flash',
            messages: [{ role: 'user', content: 'Hello' }]
        });
        expect(response.choices[0].message.content).toBe('Hello from mock!');
        expect(response.model).toBe('gemini-1.5-flash');
    });
    it('should use default model if none provided', async () => {
        const response = await provider.chat.create({
            messages: [{ role: 'user', content: 'Hello' }]
        });
        expect(response.model).toBeDefined(); // DEFAULT_MODEL from models.ts
    });
});
//# sourceMappingURL=provider.test.js.map