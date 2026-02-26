import { useState } from 'react';
import { Key, Plus, Copy, Check, Trash2, AlertCircle, LogIn, RefreshCw } from 'lucide-react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useAuth } from '../lib/AuthContext';
import { fetchAPIKeys, createAPIKey, revokeAPIKey } from '../lib/api';

export function ApiKeys() {
    const { user, loading: authLoading, signIn } = useAuth();
    const queryClient = useQueryClient();
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [newKeyName, setNewKeyName] = useState('');
    const [newlyCreatedKey, setNewlyCreatedKey] = useState<string | null>(null);
    const [copiedKey, setCopiedKey] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);

    const { data: keys, isLoading: keysLoading, error: fetchError, refetch } = useQuery({
        queryKey: ['apiKeys'],
        queryFn: async () => {
            const token = await user?.getIdToken();
            if (!token) throw new Error('Not authenticated');
            return fetchAPIKeys(token);
        },
        enabled: !!user,
    });

    const createMutation = useMutation({
        mutationFn: async (name: string) => {
            const token = await user?.getIdToken();
            if (!token) throw new Error('Not authenticated');
            return createAPIKey(token, name);
        },
        onSuccess: (data) => {
            setNewlyCreatedKey(data.key);
            setNewKeyName('');
            setShowCreateModal(false);
            queryClient.invalidateQueries({ queryKey: ['apiKeys'] });
        },
        onError: (err) => {
            setError(err instanceof Error ? err.message : 'Failed to create API key');
        },
    });

    const revokeMutation = useMutation({
        mutationFn: async (keyId: string) => {
            const token = await user?.getIdToken();
            if (!token) throw new Error('Not authenticated');
            return revokeAPIKey(token, keyId);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['apiKeys'] });
        },
        onError: (err) => {
            setError(err instanceof Error ? err.message : 'Failed to revoke API key');
        },
    });

    const handleCreateKey = () => {
        if (!newKeyName.trim()) return;
        setError(null);
        createMutation.mutate(newKeyName.trim());
    };

    const handleRevokeKey = (keyId: string) => {
        if (window.confirm('Are you sure you want to revoke this API key? This action cannot be undone.')) {
            revokeMutation.mutate(keyId);
        }
    };

    const copyToClipboard = async (text: string, id: string) => {
        try {
            await navigator.clipboard.writeText(text);
            setCopiedKey(id);
            setTimeout(() => setCopiedKey(null), 2000);
        } catch {
            console.error('Failed to copy');
        }
    };

    const formatDate = (dateStr: string | null | undefined) => {
        if (!dateStr) return 'Never';
        return new Date(dateStr).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
        });
    };

    // Show sign-in prompt if not authenticated
    if (!authLoading && !user) {
        return (
            <div className="min-h-screen p-8">
                <div className="mx-auto max-w-4xl">
                    <div className="rounded-xl border border-gray-800 bg-gray-900/30 p-12 text-center">
                        <Key className="h-12 w-12 text-gray-600 mx-auto mb-4" />
                        <h2 className="text-xl font-semibold text-white mb-2">Sign In Required</h2>
                        <p className="text-gray-400 mb-6">
                            Please sign in to manage your API keys.
                        </p>
                        <button
                            onClick={signIn}
                            className="inline-flex items-center gap-2 rounded-lg bg-purple-600 px-6 py-3 text-sm font-medium text-white hover:bg-purple-700 transition-colors"
                        >
                            <LogIn className="h-4 w-4" />
                            Sign in with Google
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    if (authLoading) {
        return (
            <div className="min-h-screen p-8">
                <div className="flex items-center justify-center py-12">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-500" />
                </div>
            </div>
        );
    }

    if (fetchError) {
        return (
            <div className="min-h-screen p-8">
                <div className="mx-auto max-w-4xl">
                    <div className="rounded-xl border border-red-800 bg-red-900/20 p-6 text-center">
                        <AlertCircle className="h-12 w-12 text-red-400 mx-auto mb-4" />
                        <p className="text-red-400 font-medium mb-2">Failed to load API keys</p>
                        <p className="text-gray-400 text-sm mb-4">
                            {fetchError instanceof Error ? fetchError.message : 'An error occurred'}
                        </p>
                        <button
                            onClick={() => refetch()}
                            className="inline-flex items-center gap-2 rounded-lg bg-gray-800 px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 transition-colors"
                        >
                            <RefreshCw className="h-4 w-4" />
                            Try Again
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen p-8">
            <div className="mx-auto max-w-4xl">
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-white mb-2">API Keys</h1>
                        <p className="text-gray-400">
                            Manage your API keys for authentication.
                        </p>
                    </div>
                    <button
                        onClick={() => setShowCreateModal(true)}
                        className="inline-flex items-center gap-2 rounded-lg bg-purple-600 px-4 py-2 text-sm font-medium text-white hover:bg-purple-700 transition-colors"
                    >
                        <Plus className="h-4 w-4" />
                        Create Key
                    </button>
                </div>

                {/* Error Display */}
                {error && (
                    <div className="mb-6 rounded-xl border border-red-800 bg-red-900/20 p-4">
                        <div className="flex items-start gap-3">
                            <AlertCircle className="h-5 w-5 text-red-400 mt-0.5" />
                            <div className="flex-1">
                                <p className="text-red-400">{error}</p>
                            </div>
                            <button
                                onClick={() => setError(null)}
                                className="text-gray-500 hover:text-gray-300"
                            >
                                ×
                            </button>
                        </div>
                    </div>
                )}

                {/* New Key Display */}
                {newlyCreatedKey && (
                    <div className="mb-6 rounded-xl border border-green-800 bg-green-900/20 p-4">
                        <div className="flex items-start gap-3">
                            <AlertCircle className="h-5 w-5 text-green-400 mt-0.5" />
                            <div className="flex-1">
                                <p className="text-green-400 font-medium mb-2">
                                    API Key Created Successfully!
                                </p>
                                <p className="text-gray-400 text-sm mb-3">
                                    Make sure to copy your API key now. You won't be able to see it again.
                                </p>
                                <div className="flex items-center gap-2">
                                    <code className="flex-1 bg-gray-950 rounded-lg px-4 py-2 text-sm text-gray-300 font-mono overflow-x-auto">
                                        {newlyCreatedKey}
                                    </code>
                                    <button
                                        onClick={() => copyToClipboard(newlyCreatedKey, 'new')}
                                        className="flex items-center gap-1.5 rounded-lg bg-gray-800 px-3 py-2 text-sm text-gray-300 hover:bg-gray-700 transition-colors whitespace-nowrap"
                                    >
                                        {copiedKey === 'new' ? (
                                            <>
                                                <Check className="h-4 w-4 text-green-400" />
                                                Copied
                                            </>
                                        ) : (
                                            <>
                                                <Copy className="h-4 w-4" />
                                                Copy
                                            </>
                                        )}
                                    </button>
                                </div>
                            </div>
                            <button
                                onClick={() => setNewlyCreatedKey(null)}
                                className="text-gray-500 hover:text-gray-300"
                            >
                                ×
                            </button>
                        </div>
                    </div>
                )}

                {/* Keys List */}
                {keysLoading ? (
                    <div className="flex items-center justify-center py-12">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-500" />
                    </div>
                ) : !keys || keys.length === 0 ? (
                    <div className="rounded-xl border border-gray-800 bg-gray-900/30 p-12 text-center">
                        <Key className="h-12 w-12 text-gray-600 mx-auto mb-4" />
                        <p className="text-gray-400 mb-4">No API keys yet</p>
                        <button
                            onClick={() => setShowCreateModal(true)}
                            className="inline-flex items-center gap-2 rounded-lg bg-purple-600 px-4 py-2 text-sm font-medium text-white hover:bg-purple-700 transition-colors"
                        >
                            <Plus className="h-4 w-4" />
                            Create your first key
                        </button>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {keys.map((key) => (
                            <div
                                key={key.id}
                                className="rounded-xl border border-gray-800 bg-gray-900/50 p-6"
                            >
                                <div className="flex items-start justify-between">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-3 mb-2">
                                            <h3 className="text-lg font-medium text-white">
                                                {key.name}
                                            </h3>
                                            <span
                                                className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${key.active
                                                    ? 'bg-green-500/10 text-green-400'
                                                    : 'bg-red-500/10 text-red-400'
                                                    }`}
                                            >
                                                {key.active ? 'Active' : 'Revoked'}
                                            </span>
                                        </div>
                                        <div className="flex items-center gap-4 text-sm text-gray-400 flex-wrap">
                                            <div className="flex items-center gap-1.5">
                                                <Key className="h-4 w-4" />
                                                <code className="font-mono">{key.prefix}</code>
                                            </div>
                                            <span>Created {formatDate(key.createdAt)}</span>
                                            <span>Last used {formatDate(key.lastUsed)}</span>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <button
                                            onClick={() => copyToClipboard(key.prefix, key.id)}
                                            className="rounded-lg p-2 text-gray-400 hover:bg-gray-800 hover:text-white transition-colors"
                                            title="Copy key prefix"
                                        >
                                            {copiedKey === key.id ? (
                                                <Check className="h-5 w-5 text-green-400" />
                                            ) : (
                                                <Copy className="h-5 w-5" />
                                            )}
                                        </button>
                                        <button
                                            onClick={() => handleRevokeKey(key.id)}
                                            disabled={revokeMutation.isPending}
                                            className="rounded-lg p-2 text-gray-400 hover:bg-red-500/10 hover:text-red-400 transition-colors disabled:opacity-50"
                                            title="Revoke key"
                                        >
                                            <Trash2 className="h-5 w-5" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Warning */}
                <div className="mt-8 rounded-xl border border-yellow-800/50 bg-yellow-900/10 p-4">
                    <div className="flex items-start gap-3">
                        <AlertCircle className="h-5 w-5 text-yellow-500 mt-0.5" />
                        <div>
                            <p className="text-yellow-500 font-medium mb-1">Security Notice</p>
                            <p className="text-gray-400 text-sm">
                                Never share your API keys. Treat them like passwords. If you suspect a key has been
                                compromised, revoke it immediately and create a new one.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Create Modal */}
            {showCreateModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
                    <div className="w-full max-w-md rounded-xl border border-gray-800 bg-gray-900 p-6">
                        <h2 className="text-xl font-semibold text-white mb-4">Create API Key</h2>
                        <div className="mb-6">
                            <label className="block text-sm font-medium text-gray-300 mb-2">
                                Key Name
                            </label>
                            <input
                                type="text"
                                value={newKeyName}
                                onChange={(e) => setNewKeyName(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleCreateKey()}
                                placeholder="e.g., Development, Production"
                                className="w-full rounded-lg border border-gray-700 bg-gray-800 px-4 py-2 text-white placeholder-gray-500 focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500"
                                autoFocus
                            />
                            <p className="mt-2 text-xs text-gray-500">
                                Give your key a descriptive name to identify it later.
                            </p>
                        </div>
                        <div className="flex justify-end gap-3">
                            <button
                                onClick={() => {
                                    setShowCreateModal(false);
                                    setNewKeyName('');
                                }}
                                className="rounded-lg px-4 py-2 text-sm font-medium text-gray-400 hover:text-white transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleCreateKey}
                                disabled={!newKeyName.trim() || createMutation.isPending}
                                className="rounded-lg bg-purple-600 px-4 py-2 text-sm font-medium text-white hover:bg-purple-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {createMutation.isPending ? 'Creating...' : 'Create Key'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}