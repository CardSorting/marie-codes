/**
 * Task Handlers
 */

import { tasks } from 'firebase-functions';
import { trackUsage } from '../services/usage.service.js';
import { UsageTrackingPayload } from '../types.js';

export const processUsageTracking = tasks.onTaskDispatched({
    retryConfig: { maxAttempts: 5, minBackoffSeconds: 60 },
    rateLimits: { maxConcurrentDispatches: 100 },
}, async (event) => {
    const data = event.data as UsageTrackingPayload;
    await trackUsage(data);
});
