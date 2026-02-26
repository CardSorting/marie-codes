/**
 * Security Helpers
 */
import { randomBytes, createHash } from 'crypto';
export function generateAPIKey() {
    const prefix = 'mc';
    const randomString = randomBytes(24).toString('hex');
    return `${prefix}_${randomString}`;
}
export function hashAPIKey(apiKey) {
    return createHash('sha256').update(apiKey).digest('hex').substring(0, 16);
}
//# sourceMappingURL=security.js.map