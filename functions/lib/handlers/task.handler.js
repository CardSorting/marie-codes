/**
 * Task Handlers
 */
import { tasks } from 'firebase-functions';
import { trackUsage } from '../services/usage.service.js';
export const processUsageTracking = tasks.onTaskDispatched({
    retryConfig: { maxAttempts: 5, minBackoffSeconds: 60 },
    rateLimits: { maxConcurrentDispatches: 100 },
}, async (event) => {
    const data = event.data;
    await trackUsage(data);
});
//# sourceMappingURL=task.handler.js.map