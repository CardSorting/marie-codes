import { useState } from 'react';
import { Key, Plus, Copy, Check, Trash2, AlertCircle, LogIn, RefreshCw, Activity, Shield } from 'lucide-react';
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
            <div className="min-h-screen flex items-center justify-center bg-[#050508] p-4">
                <div className="max-w-md w-full glass-panel rounded-3xl p-10 text-center relative border-white/5">
                    <div className="absolute inset-0 bg-sky-500/5 blur-3xl rounded-full" />
                    <div className="relative">
                        <Key className="h-12 w-12 text-slate-600 mx-auto mb-6" />
                        <h2 className="text-2xl font-bold text-white mb-3">Neural Authorization Required</h2>
                        <p className="text-slate-400 mb-8 leading-relaxed">Please synchronize your mind before managing neural access keys.</p>
                        <button
                            onClick={signIn}
                            className="w-full py-4 bg-sky-500 hover:bg-sky-400 text-white font-bold rounded-2xl transition-all shadow-[0_0_20px_-5px_rgba(14,165,233,0.5)] flex items-center justify-center gap-3 active:scale-[0.98]"
                        >
                            <LogIn className="h-4 w-4" /> Sign in with Neural ID
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    if (authLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#050508]">
                <div className="relative">
                    <div className="absolute inset-0 blur-xl bg-sky-500/20 rounded-full animate-pulse" />
                    <RefreshCw className="w-10 h-10 text-sky-500 animate-spin relative" />
                </div>
            </div>
        );
    }

    if (fetchError) {
        return (
            <div className="min-h-screen p-8 flex items-center justify-center bg-[#050508]">
                <div className="max-w-md w-full glass-panel rounded-3xl p-10 text-center border-rose-500/20">
                    <AlertCircle className="h-12 w-12 text-rose-400 mx-auto mb-6" />
                    <p className="text-rose-400 font-bold mb-2">Neural Link Interrupted</p>
                    <p className="text-slate-500 text-sm mb-8 leading-relaxed">
                        {fetchError instanceof Error ? fetchError.message : 'A neural disruption occurred'}
                    </p>
                    <button
                        onClick={() => refetch()}
                        className="w-full py-4 bg-white/5 hover:bg-white/10 text-slate-300 font-bold rounded-2xl transition-all border border-white/5 flex items-center justify-center gap-2"
                    >
                        <RefreshCw className="h-4 w-4" /> Re-synchronize
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#050508] p-8 font-sans">
            <div className="mx-auto max-w-4xl">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 relative">
                    <div className="absolute -top-24 -left-24 w-96 h-96 bg-sky-500/5 blur-[120px] rounded-full pointer-events-none" />
                    <div className="relative">
                        <div className="flex items-center gap-2 text-sky-400 mb-3">
                            <Key className="w-4 h-4" />
                            <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Neural Access Management</span>
                        </div>
                        <h1 className="text-5xl font-bold text-white mb-2 tracking-tight">Neural Keys</h1>
                        <p className="text-slate-500 max-w-md leading-relaxed">Manage your secure handshakes for the MarieCoder gateway.</p>
                    </div>
                    <button
                        onClick={() => setShowCreateModal(true)}
                        className="glass-panel p-5 px-8 rounded-2xl border-white/5 bg-sky-500 hover:bg-sky-400 text-white font-bold transition-all shadow-[0_0_40px_-10px_rgba(14,165,233,0.3)] active:scale-[0.98] flex items-center gap-3"
                    >
                        <Plus className="h-5 w-5" />
                        Manifest Key
                    </button>
                </div>

                {/* Error Display */}
                {error && (
                    <div className="mb-8 rounded-3xl glass-panel border-rose-500/20 bg-rose-500/5 p-6 animate-in slide-in-from-top-4">
                        <div className="flex items-start gap-4">
                            <div className="p-2 rounded-xl bg-rose-500/10">
                                <AlertCircle className="h-5 w-5 text-rose-400" />
                            </div>
                            <div className="flex-1">
                                <p className="text-rose-400 font-bold text-sm">Disruption Detected</p>
                                <p className="text-rose-400/70 text-sm mt-1">{error}</p>
                            </div>
                            <button
                                onClick={() => setError(null)}
                                className="text-rose-400/50 hover:text-rose-400 transition-colors"
                            >
                                <Plus className="w-5 h-5 rotate-45" />
                            </button>
                        </div>
                    </div>
                )}

                {/* New Key Display */}
                {newlyCreatedKey && (
                    <div className="mb-8 rounded-3xl glass-panel border-emerald-500/20 bg-emerald-500/5 p-8 animate-in zoom-in-95 duration-500">
                        <div className="flex items-start gap-4">
                            <div className="p-2 rounded-xl bg-emerald-500/10">
                                <Check className="h-5 w-5 text-emerald-400" />
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-emerald-400 font-bold text-lg mb-2">Neural Key Manifested</p>
                                <p className="text-slate-400 text-sm mb-4 leading-relaxed">
                                    Copy this secret immediately. It will be encrypted and hidden forever once you close this window.
                                </p>
                                <div className="flex items-center gap-3">
                                    <code className="flex-1 bg-[#0a0a0f] rounded-2xl px-6 py-4 text-sm text-emerald-400 font-mono border border-emerald-500/10 overflow-x-auto">
                                        {newlyCreatedKey}
                                    </code>
                                    <button
                                        onClick={() => copyToClipboard(newlyCreatedKey, 'new')}
                                        className="p-4 rounded-2xl bg-emerald-500 text-white hover:bg-emerald-400 transition-all active:scale-95 shadow-[0_0_30px_-5px_rgba(16,185,129,0.3)]"
                                    >
                                        {copiedKey === 'new' ? <Check className="h-5 w-5" /> : <Copy className="h-5 w-5" />}
                                    </button>
                                </div>
                            </div>
                            <button
                                onClick={() => setNewlyCreatedKey(null)}
                                className="text-slate-500 hover:text-white transition-colors"
                            >
                                <Plus className="w-6 h-6 rotate-45" />
                            </button>
                        </div>
                    </div>
                )}

                {/* Keys List */}
                {keysLoading ? (
                    <div className="flex items-center justify-center py-24">
                        <RefreshCw className="w-10 h-10 text-sky-500 animate-spin" />
                    </div>
                ) : !keys || keys.length === 0 ? (
                    <div className="glass-panel rounded-3xl border-white/5 p-20 text-center">
                        <div className="absolute inset-0 bg-sky-500/5 blur-3xl rounded-full" />
                        <div className="relative">
                            <Key className="h-12 w-12 text-slate-700 mx-auto mb-6" />
                            <p className="text-slate-500 mb-8 font-medium">No neural keys have been manifested in this cycle.</p>
                            <button
                                onClick={() => setShowCreateModal(true)}
                                className="inline-flex items-center gap-3 rounded-2xl bg-white/5 border border-white/10 px-8 py-4 text-sm font-bold text-white hover:bg-white/10 transition-all active:scale-95"
                            >
                                <Plus className="h-4 w-4" /> Manifest Your First Key
                            </button>
                        </div>
                    </div>
                ) : (
                    <div className="space-y-6">
                        <div className="flex items-center gap-3 ml-2 mb-2">
                            <div className="w-1 h-4 bg-sky-500 rounded-full" />
                            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em]">Active Neural Links</h3>
                        </div>
                        {keys.map((key) => (
                            <div
                                key={key.id}
                                className="group relative rounded-3xl glass-panel border-white/5 p-8 transition-all hover:border-white/10 hover:shadow-[0_0_40px_-15px_rgba(255,255,255,0.05)]"
                            >
                                <div className="absolute inset-0 bg-sky-500/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-3xl" />
                                <div className="relative flex items-center justify-between">
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-4 mb-3">
                                            <h3 className="text-xl font-bold text-white truncate group-hover:text-sky-400 transition-colors">
                                                {key.name}
                                            </h3>
                                            <div
                                                className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${key.active
                                                    ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                                                    : 'bg-rose-500/10 text-rose-400 border-rose-500/20'
                                                    }`}
                                            >
                                                {key.active ? 'Synchronized' : 'Severed'}
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-6 text-xs text-slate-500 font-medium">
                                            <div className="flex items-center gap-2">
                                                <div className="w-1.5 h-1.5 rounded-full bg-sky-500" />
                                                <code className="font-mono text-slate-300">{key.prefix}...</code>
                                            </div>
                                            <span>Manifested {formatDate(key.createdAt)}</span>
                                            {key.lastUsed && (
                                                <span className="flex items-center gap-2">
                                                    <Activity className="w-3 h-3 text-emerald-400" />
                                                    Last Pulse {formatDate(key.lastUsed)}
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <button
                                            onClick={() => copyToClipboard(key.prefix, key.id)}
                                            className="p-4 rounded-2xl bg-white/5 text-slate-400 hover:text-white hover:bg-white/10 transition-all"
                                            title="Copy Prefix"
                                        >
                                            {copiedKey === key.id ? (
                                                <Check className="h-5 w-5 text-emerald-400" />
                                            ) : (
                                                <Copy className="h-5 w-5" />
                                            )}
                                        </button>
                                        <button
                                            onClick={() => handleRevokeKey(key.id)}
                                            disabled={revokeMutation.isPending}
                                            className="p-4 rounded-2xl bg-white/5 text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition-all disabled:opacity-50"
                                            title="Sever Link"
                                        >
                                            <Trash2 className="h-5 w-5" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Security Advice */}
                <div className="mt-12 rounded-3xl glass-panel border-white/5 bg-[#050508]/50 p-8 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                        <Shield className="w-16 h-16 text-sky-400" />
                    </div>
                    <div className="flex items-start gap-4 relative">
                        <div className="p-3 rounded-2xl bg-sky-500/10">
                            <Shield className="h-6 w-6 text-sky-400" />
                        </div>
                        <div>
                            <p className="text-white font-bold mb-2">Neural Security Protocol</p>
                            <p className="text-slate-400 text-sm leading-relaxed max-w-2xl">
                                Your API keys grant direct cognitive access to MarieCoder. Never store them in plaintext or commit them to source control. Treat them with the same sanctity as your private consciousness.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Create Modal */}
            {showCreateModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-6 backdrop-blur-xl bg-[#050508]/80 animate-in fade-in duration-300">
                    <div className="w-full max-w-lg glass-panel rounded-3xl p-10 relative overflow-hidden shadow-2xl animate-in zoom-in-95 duration-500 border-white/10">
                        <div className="absolute -top-24 -right-24 w-64 h-64 bg-sky-500/10 blur-[100px] rounded-full" />

                        <div className="relative">
                            <div className="flex items-center gap-4 mb-8">
                                <div className="p-3 rounded-2xl bg-sky-500/10">
                                    <Plus className="h-6 w-6 text-sky-400" />
                                </div>
                                <h2 className="text-2xl font-bold text-white tracking-tight">Manifest New Key</h2>
                            </div>

                            <div className="space-y-6 mb-10">
                                <div>
                                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mb-3 ml-1">
                                        Interface Mapping Name
                                    </label>
                                    <input
                                        type="text"
                                        value={newKeyName}
                                        onChange={(e) => setNewKeyName(e.target.value)}
                                        onKeyDown={(e) => e.key === 'Enter' && handleCreateKey()}
                                        placeholder="e.g. Production Cluster, Local Shell"
                                        className="w-full rounded-2xl bg-[#0a0a0f] border border-white/5 px-6 py-4 text-white placeholder-slate-600 focus:border-sky-500/50 focus:outline-none focus:ring-4 focus:ring-sky-500/10 transition-all"
                                        autoFocus
                                    />
                                </div>
                                <p className="text-slate-500 text-xs leading-relaxed px-1">
                                    Provide a unique identifier to distinguish this neural link in your cognitive analytics.
                                </p>
                            </div>

                            <div className="flex flex-col sm:flex-row gap-4">
                                <button
                                    onClick={() => {
                                        setShowCreateModal(false);
                                        setNewKeyName('');
                                    }}
                                    className="flex-1 py-4 px-6 rounded-2xl bg-white/5 text-slate-300 font-bold hover:bg-white/10 transition-all order-2 sm:order-1 active:scale-95"
                                >
                                    Abort
                                </button>
                                <button
                                    onClick={handleCreateKey}
                                    disabled={!newKeyName.trim() || createMutation.isPending}
                                    className="flex-2 py-4 px-6 rounded-2xl bg-sky-500 text-white font-bold hover:bg-sky-400 transition-all shadow-[0_0_30px_-5px_rgba(14,165,233,0.3)] disabled:opacity-50 disabled:cursor-not-allowed order-1 sm:order-2 active:scale-95"
                                >
                                    {createMutation.isPending ? (
                                        <RefreshCw className="w-5 h-5 animate-spin mx-auto" />
                                    ) : (
                                        'Manifest Key'
                                    )}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}