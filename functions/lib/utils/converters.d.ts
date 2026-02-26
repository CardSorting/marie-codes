/**
 * Message Converters for Vertex AI
 */
import { ChatCompletionRequest } from '../types.js';
export declare function convertMessages(messages: ChatCompletionRequest['messages']): {
    contents: {
        role: string;
        parts: {
            text?: string;
            inlineData?: {
                mimeType: string;
                data: string;
            };
        }[];
    }[];
    systemInstruction: {
        role: string;
        parts: {
            text: string;
        }[];
    } | undefined;
};
