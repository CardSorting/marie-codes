/**
 * Message Converters for Vertex AI
 */

import { ChatCompletionRequest } from '../types.js';

export function convertMessages(messages: ChatCompletionRequest['messages']) {
    const contents: { role: string; parts: { text?: string; inlineData?: { mimeType: string; data: string } }[] }[] = [];
    let systemInstruction: { role: string; parts: { text: string }[] } | undefined;

    // Extract system message
    const systemMsg = messages.find(m => m.role === 'system');
    if (systemMsg && typeof systemMsg.content === 'string') {
        systemInstruction = {
            role: 'system',
            parts: [{ text: systemMsg.content }]
        };
    }

    // Convert other messages
    for (const msg of messages) {
        if (msg.role === 'system') continue;

        const role = msg.role === 'assistant' ? 'model' : 'user';
        const parts: { text?: string; inlineData?: { mimeType: string; data: string } }[] = [];

        if (typeof msg.content === 'string') {
            parts.push({ text: msg.content });
        } else if (Array.isArray(msg.content)) {
            for (const part of msg.content) {
                if (part.type === 'text' && part.text) {
                    parts.push({ text: part.text });
                } else if (part.type === 'image_url' && part.image_url) {
                    const url = part.image_url.url;
                    if (url.startsWith('data:')) {
                        const matches = url.match(/^data:([^;]+);base64,(.+)$/);
                        if (matches) {
                            parts.push({
                                inlineData: {
                                    mimeType: matches[1],
                                    data: matches[2]
                                }
                            });
                        }
                    }
                }
            }
        }

        if (parts.length > 0) {
            contents.push({ role, parts });
        }
    }

    return { contents, systemInstruction };
}
