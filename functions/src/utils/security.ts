/**
 * Security Helpers
 */

import { randomBytes, createHash } from 'crypto';

export function generateAPIKey(): string {
    const prefix = 'mc';
    const randomString = randomBytes(24).toString('hex');
    return `${prefix}_${randomString}`;
}

export function hashAPIKey(apiKey: string): string {
    return createHash('sha256').update(apiKey).digest('hex').substring(0, 16);
}
