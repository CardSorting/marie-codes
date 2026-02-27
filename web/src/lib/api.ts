// API configuration and utilities for MarieCoder

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001/marie-coder/us-central1';
const API_URL = `${API_BASE_URL}/api`;

export interface AuditLog {
    id: string;
    type: string;
    userId: string;
    timestamp: string;
    metadata?: any;
}

export interface Model {
    id: string;
    name: string;
    created: number;
    owned_by: string;
    context_length: number;
    pricing?: {
        prompt: string;
        completion: string;
    };
}

export interface ModelList {
    object: 'list';
    data: Model[];
}

export interface APIKey {
    id: string;
    name: string;
    prefix: string;
    active: boolean;
    createdAt: string;
    lastUsed?: string | null;
}

export interface UsageStats {
    totalTokens: number;
    promptTokens: number;
    completionTokens: number;
    requests: number;
    byModel: Record<string, { tokens: number; requests: number; credits: number }>;
    dailyUsage: Array<{ date: string; credits: number; requests: number }>;
    account: {
        health: {
            status: 'green' | 'yellow' | 'red';
            reason: string;
        };
        insights: Array<{
            type: 'optimization' | 'info' | 'warning';
            title: string;
            message: string;
            impact: 'high' | 'medium' | 'low';
        }>;
        team: {
            id: string;
            name: string;
            seats: {
                total: number;
                used: number;
            };
            memberStats: Array<{
                userId: string;
                name: string;
                credits: number;
                requests: number;
                status: 'active' | 'inactive';
            }>;
        } | null;
    };
    plan: {
        tier: string;
        limits: {
            credits: number;
            resetIntervalHours: number;
        };
        currentUsage: {
            balance: number;
            percentUsed: number;
            reserved: number;
        };
        projection: {
            velocityCreditsPerHour: string;
            projectedExhaustionTime: string | null;
        };
    };
    ledger: {
        recentTransactions: Array<{
            timestamp: string;
            amount: number;
            type: string;
            referenceId: string;
            metadata?: any;
        }>;
    };
    period: {
        start: string;
        end: string;
    };
}

export interface APIError {
    message: string;
    type: string;
    code?: string;
}

class APIErrorClass extends Error {
    type: string;
    code?: string;

    constructor(error: APIError) {
        super(error.message);
        this.type = error.type;
        this.code = error.code;
        this.name = 'APIError';
    }
}

async function handleResponse<T>(response: Response): Promise<T> {
    if (!response.ok) {
        const errorData = await response.json().catch(() => ({ error: { message: 'Unknown error', type: 'unknown_error' } }));
        throw new APIErrorClass(errorData.error || { message: 'Request failed', type: 'api_error' });
    }
    return response.json();
}

// Fetch available models with pricing (public endpoint)
export async function fetchModels(): Promise<ModelList> {
    const response = await fetch(`${API_URL}/listModelsWithDetails`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
        },
    });

    return handleResponse<ModelList>(response);
}

// Fetch API keys (requires auth)
export async function fetchAPIKeys(token: string): Promise<APIKey[]> {
    const response = await fetch(`${API_URL}/listApiKeys`, {
        method: 'GET',
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
        },
    });

    return handleResponse<APIKey[]>(response);
}

// Create new API key
export async function createAPIKey(token: string, name: string): Promise<{ key: string; id: string; name: string; prefix: string; createdAt: string }> {
    const response = await fetch(`${API_URL}/createApiKey`, {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name }),
    });

    return handleResponse<{ key: string; id: string; name: string; prefix: string; createdAt: string }>(response);
}

// Revoke API key
export async function revokeAPIKey(token: string, keyId: string): Promise<{ success: boolean; message: string }> {
    const response = await fetch(`${API_URL}/revokeApiKey`, {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ keyId }),
    });

    return handleResponse<{ success: boolean; message: string }>(response);
}

// Fetch usage stats
export async function fetchUsageStats(token: string): Promise<UsageStats> {
    const response = await fetch(`${API_URL}/getUsageAnalytics`, {
        method: 'GET',
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
        },
    });

    return handleResponse<UsageStats>(response);
}

// Get model details
export async function fetchModelDetails(modelId: string): Promise<Model> {
    const response = await fetch(`${API_URL}/getModelDetails?model=${encodeURIComponent(modelId)}`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
        },
    });

    return handleResponse<Model>(response);
}

// Fetch audit logs
export async function fetchAuditLogs(token: string): Promise<AuditLog[]> {
    const response = await fetch(`${API_URL}/getAuditLogs`, {
        method: 'GET',
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
        },
    });

    return handleResponse<AuditLog[]>(response);
}

export { APIErrorClass };
