/**
 * Chat Handler
 */

import { https, logger } from 'firebase-functions';
import { corsHandler, queue } from '../config.js';
import { validateAPIKey } from '../services/auth.service.js';
import { getVertexModel, getProvider } from '../services/model.service.js';
import { convertMessages } from '../utils/converters.js';
import { ChatCompletionRequest } from '../types.js';
import { checkQuota, getUserPlan, trackUsage } from '../services/usage.service.js';
import { PLAN_LIMITS, CREDIT_WEIGHTS } from '../config.js';
import * as walletService from '../services/wallet.service.js';


export const chatCompletions = https.onRequest(async (req, res) => {
    await corsHandler(req, res, async () => {
        const correlationId = req.headers['x-correlation-id'] || `corr-${Date.now()}-${Math.random().toString(36).substring(7)}`;
        const apiKeyData = await validateAPIKey(req.headers.authorization);

        if (!apiKeyData) {
            logger.warn('Unauthorized access attempt', { correlationId });
            res.status(401).json({
                error: { message: 'Invalid or missing API key', type: 'invalid_request_error', code: 'invalid_api_key' }
            });
            return;
        }

        logger.info('Processing Chat Request', { correlationId, userId: apiKeyData.userId });

        const body = req.body as ChatCompletionRequest;
        if (!body.model || !body.messages || !Array.isArray(body.messages)) {
            res.status(400).json({
                error: { message: 'Missing required fields: model and messages', type: 'invalid_request_error' }
            });
            return;
        }

        let completionId = `chatcmpl-${Date.now()}-${Math.random().toString(36).substring(2, 10)}`;
        let estimatedCredits = 0;

        try {
            // Check Quota and Model Access
            const quotaCheck = await checkQuota(apiKeyData.userId, body.model);
            if (!quotaCheck.allowed) {
                res.status(403).json({
                    error: {
                        message: quotaCheck.reason,
                        type: 'insufficient_quota_error',
                        code: 'quota_exceeded'
                    }
                });
                return;
            }

            // Get plan for headers
            const plan = await getUserPlan(apiKeyData.userId);
            const wallet = await walletService.getWallet(apiKeyData.userId);
            const limits = PLAN_LIMITS[plan.tier as keyof typeof PLAN_LIMITS];

            const currentBalance = wallet ? wallet.balance : 0;
            const remaining = Math.max(0, limits.creditsPer5h - currentBalance);

            const provider = getProvider(body.model);

            const { contents, systemInstruction } = convertMessages(body.messages);

            const request = {
                contents,
                systemInstruction,
                generationConfig: {
                    temperature: body.temperature,
                    topP: body.top_p,
                    maxOutputTokens: body.max_tokens,
                    stopSequences: typeof body.stop === 'string' ? [body.stop] : body.stop
                }
            };

            const created = Math.floor(Date.now() / 1000);
            const weight = CREDIT_WEIGHTS[body.model] || 1;

            // Hardening: Start Credit Reservation (Conservative estimate)
            estimatedCredits = ((body.max_tokens || 1000) / 1000) * weight;
            await walletService.reserveCredits(apiKeyData.userId, estimatedCredits, completionId);

            // Set Quota Headers
            res.setHeader('X-Quota-Limit', limits.creditsPer5h.toString());
            res.setHeader('X-Quota-Remaining', (remaining - estimatedCredits).toFixed(2));
            res.setHeader('X-Quota-Tier', plan.tier);

            if (body.stream) {
                res.setHeader('Content-Type', 'text/event-stream');
                res.setHeader('Cache-Control', 'no-cache');
                res.setHeader('Connection', 'keep-alive');

                let fullText = '';
                let promptTokens = 0;
                let completionTokens = 0;

                if (provider.type === 'vertex') {
                    const request = {
                        contents,
                        systemInstruction,
                        generationConfig: {
                            temperature: body.temperature,
                            topP: body.top_p,
                            maxOutputTokens: body.max_tokens,
                            stopSequences: typeof body.stop === 'string' ? [body.stop] : body.stop
                        }
                    };
                    const stream = await (provider.instance as any).generateContentStream(request as any);
                    for await (const chunk of stream.stream) {
                        const text = chunk.candidates?.[0]?.content?.parts?.[0]?.text || '';
                        if (chunk.usageMetadata) {
                            promptTokens = chunk.usageMetadata.promptTokenCount || 0;
                            completionTokens = chunk.usageMetadata.candidatesTokenCount || 0;
                        }

                        if (text) {
                            fullText += text;
                            const sseChunk = {
                                id: completionId,
                                object: 'chat.completion.chunk',
                                created,
                                model: body.model,
                                choices: [{ index: 0, delta: { content: text }, finish_reason: null }]
                            };
                            res.write(`data: ${JSON.stringify(sseChunk)}\n\n`);
                        }
                    }
                } else {
                    // Cloudflare Streaming
                    const stream = await provider.instance.chat.create({
                        ...body,
                        model: provider.modelId,
                        stream: true
                    } as any);

                    for await (const chunk of stream) {
                        if (chunk.choices[0]?.delta?.content) {
                            fullText += chunk.choices[0].delta.content;
                            res.write(`data: ${JSON.stringify(chunk)}\n\n`);
                        }
                        if (chunk.usage) {
                            promptTokens = chunk.usage.prompt_tokens;
                            completionTokens = chunk.usage.completion_tokens;
                        }
                    }
                }

                res.write(`data: ${JSON.stringify({
                    id: completionId,
                    object: 'chat.completion.chunk',
                    created,
                    model: body.model,
                    choices: [{ index: 0, delta: {}, finish_reason: 'stop' }]
                })}\n\n`);
                res.write('data: [DONE]\n\n');
                res.end();

                // Track and Settle
                await trackUsage({
                    userId: apiKeyData.userId,
                    model: body.model,
                    fullText,
                    completionId,
                    stream: true,
                    usageMetadata: { promptTokens, completionTokens, totalTokens: promptTokens + completionTokens },
                    timestamp: new Date().toISOString()
                }, estimatedCredits);

                return;
            }

            // Non-streaming
            let fullText = '';
            let promptTokens = 0;
            let completionTokens = 0;

            if (provider.type === 'vertex') {
                const request = {
                    contents,
                    systemInstruction,
                    generationConfig: {
                        temperature: body.temperature,
                        topP: body.top_p,
                        maxOutputTokens: body.max_tokens,
                        stopSequences: typeof body.stop === 'string' ? [body.stop] : body.stop
                    }
                };
                const result = await (provider.instance as any).generateContent(request as any);
                const response = await result.response;
                fullText = response.candidates?.[0]?.content?.parts?.map((p: any) => p.text || '').join('') || '';
                promptTokens = response.usageMetadata?.promptTokenCount || 0;
                completionTokens = response.usageMetadata?.candidatesTokenCount || 0;
            } else {
                // Cloudflare Non-streaming
                const completion = await provider.instance.chat.create({
                    ...body,
                    model: provider.modelId,
                    stream: false
                } as any);
                fullText = completion.choices[0].message.content;
                promptTokens = completion.usage?.prompt_tokens || 0;
                completionTokens = completion.usage?.completion_tokens || 0;
            }

            const completion = {
                id: completionId,
                object: 'chat.completion',
                created,
                model: body.model,
                choices: [{
                    index: 0,
                    message: { role: 'assistant', content: fullText },
                    finish_reason: 'stop'
                }],
                usage: {
                    prompt_tokens: promptTokens,
                    completion_tokens: completionTokens,
                    total_tokens: promptTokens + completionTokens
                }
            };

            // Track and Settle
            await trackUsage({
                userId: apiKeyData.userId,
                model: body.model,
                fullText,
                completionId,
                stream: false,
                usageMetadata: {
                    promptTokens: completion.usage.prompt_tokens,
                    completionTokens: completion.usage.completion_tokens,
                    totalTokens: completion.usage.total_tokens
                },
                timestamp: new Date().toISOString()
            }, estimatedCredits);

            res.json(completion);

        } catch (error) {
            logger.error('Chat completion error:', error);
            res.status(500).json({
                error: { message: error instanceof Error ? error.message : 'Internal server error', type: 'api_error' }
            });
        }
    });
});

