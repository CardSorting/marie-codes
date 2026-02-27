import { useState } from 'react';
import { Copy, Check, Zap, Clock, AlertCircle, RefreshCw, Brain, Activity, Box } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { fetchModels } from '../lib/api';
import type { Model } from '../lib/api';

export function Models() {
    const { data, isLoading, error, refetch } = useQuery({
        queryKey: ['models'],
        queryFn: fetchModels,
        staleTime: 1000 * 60 * 10, // 10 minutes
    });

    const models = data?.data ?? [];

    const copyModelId = async (id: string, e: React.MouseEvent) => {
        e.stopPropagation();
        try {
            await navigator.clipboard.writeText(id);
        } catch {
            console.error('Failed to copy');
        }
    };

    const formatContext = (length: number) => {
        if (length >= 1000000) {
            return `${length / 1000000}M`;
        }
        return `${length / 1000}K`;
    };

    const formatPricing = (price: string) => {
        const num = parseFloat(price);
        return `$${(num * 1000000).toFixed(2)}/1M tokens`;
    };

    if (error) {
        return (
            <div className="min-h-screen p-8 flex items-center justify-center bg-[#050508]">
                <div className="max-w-md w-full glass-panel rounded-3xl p-10 text-center border-rose-500/20">
                    <AlertCircle className="h-12 w-12 text-rose-400 mx-auto mb-6" />
                    <p className="text-rose-400 font-bold mb-2">Neural Scan Failed</p>
                    <p className="text-slate-500 text-sm mb-8 leading-relaxed">
                        {error instanceof Error ? error.message : 'An error occurred while fetching neural indices'}
                    </p>
                    <button
                        onClick={() => refetch()}
                        className="w-full py-4 bg-white/5 hover:bg-white/10 text-slate-300 font-bold rounded-2xl transition-all border border-white/5 flex items-center justify-center gap-2"
                    >
                        <RefreshCw className="h-4 w-4" /> Restart Scan
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#050508] p-8 font-sans">
            <div className="mx-auto max-w-6xl">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 relative">
                    <div className="absolute -top-24 -left-24 w-96 h-96 bg-purple-500/5 blur-[120px] rounded-full pointer-events-none" />
                    <div className="relative">
                        <div className="flex items-center gap-2 text-sky-400 mb-3">
                            <Box className="w-4 h-4" />
                            <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Neural Entity Browser</span>
                        </div>
                        <h1 className="text-5xl font-bold text-white mb-2 tracking-tight">Neural Models</h1>
                        <p className="text-slate-500 max-w-xl leading-relaxed">
                            Browse the available sentient minds within the Gateway.
                            Fully compatible with the universal OpenAI protocol.
                        </p>
                    </div>
                    <div className="glass-panel p-5 px-8 rounded-2xl border-white/5 relative overflow-hidden group">
                        <div className="absolute inset-0 bg-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                        <p className="text-[10px] text-slate-500 uppercase font-bold tracking-[0.2em] mb-1 relative">Gateway Status</p>
                        <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
                            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
                            Active Links
                        </div>
                    </div>
                </div>

                {/* Models Grid */}
                {isLoading ? (
                    <div className="flex items-center justify-center py-24">
                        <RefreshCw className="w-10 h-10 text-sky-500 animate-spin" />
                    </div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-in fade-in slide-in-from-bottom-8 duration-1000">
                        {models.map((model) => (
                            <ModelCard
                                key={model.id}
                                model={model}
                                onCopyId={copyModelId}
                                formatContext={formatContext}
                                formatPricing={formatPricing}
                            />
                        ))}
                    </div>
                )}

                {/* Info Section */}
                <div className="mt-12 rounded-3xl glass-panel border-white/5 bg-[#050508]/50 p-10 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                        <Zap className="w-16 h-16 text-sky-400" />
                    </div>
                    <div className="relative">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-1 h-4 bg-sky-500 rounded-full" />
                            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em]">Cognitive Weighting & Latency</h3>
                        </div>
                        <p className="text-slate-400 text-sm leading-relaxed max-w-3xl mb-8">
                            Tokens processed through the Neural Gateway are weighted by the complexity of the manifesting entity.
                            High-intelligence models like Gemini Pro provide deeper reasoning at a higher cognitive cost,
                            while Flash models offer warp-speed synchronization for high-volume tasks.
                        </p>
                        <div className="flex items-center gap-4 text-xs text-slate-500 font-medium">
                            <Clock className="w-4 h-4 text-sky-400/50" />
                            <span>Indices synchronized every 600 pulses</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

interface ModelCardProps {
    model: Model;
    onCopyId: (id: string, e: React.MouseEvent) => Promise<void>;
    formatContext: (length: number) => string;
    formatPricing: (price: string) => string;
}

function ModelCard({ model, onCopyId, formatContext, formatPricing }: ModelCardProps) {
    const [copiedId, setCopiedId] = useState<string | null>(null);

    const handleCopy = async (e: React.MouseEvent) => {
        await onCopyId(model.id, e);
        setCopiedId(model.id);
        setTimeout(() => setCopiedId(null), 2000);
    };

    return (
        <div className="group relative rounded-3xl glass-panel border-white/5 transition-all hover:border-white/10 hover:shadow-[0_0_40px_-15px_rgba(14,165,233,0.1)] overflow-hidden">
            <div className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-sky-500 via-purple-500 to-sky-500 opacity-0 group-hover:opacity-30 transition-opacity" />

            {/* Model Header */}
            <div className="p-8 border-b border-white/5 relative">
                <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                    <Brain className="w-12 h-12 text-white" />
                </div>
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6 relative">
                    <div>
                        <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-sky-400 transition-colors tracking-tight">
                            {model.name}
                        </h3>
                        <div className="flex items-center gap-3">
                            <div className="px-2 py-0.5 rounded-md bg-white/5 border border-white/5 text-[10px] uppercase font-bold text-slate-500 tracking-wider">
                                {model.owned_by}
                            </div>
                            <span className="text-xs text-slate-600 font-medium">ID Manifest: {model.id}</span>
                        </div>
                    </div>
                    <button
                        onClick={handleCopy}
                        className="flex items-center gap-2 rounded-xl bg-white/5 px-4 py-2.5 text-xs font-bold text-slate-300 hover:bg-white/10 hover:text-white transition-all active:scale-95 border border-white/5"
                    >
                        {copiedId === model.id ? (
                            <>
                                <Check className="h-4 w-4 text-emerald-400" />
                                Synchronized
                            </>
                        ) : (
                            <>
                                <Copy className="h-4 w-4" />
                                Copy ID
                            </>
                        )}
                    </button>
                </div>
            </div>

            {/* Model Stats */}
            <div className="p-8 relative">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
                    <div className="rounded-2xl bg-white/2 border border-white/5 p-4 group-hover:bg-sky-500/2 transition-colors">
                        <div className="flex items-center gap-2 text-sky-400 mb-2">
                            <Zap className="h-4 w-4" />
                            <span className="text-[10px] font-bold uppercase tracking-wider">Mind Width</span>
                        </div>
                        <p className="text-2xl font-bold text-white tracking-tight">
                            {formatContext(model.context_length)}
                        </p>
                    </div>
                    <div className="rounded-2xl bg-white/2 border border-white/5 p-4 group-hover:bg-purple-500/2 transition-colors text-slate-300">
                        <div className="flex items-center gap-2 text-purple-400 mb-2">
                            <Activity className="h-4 w-4" />
                            <span className="text-[10px] font-bold uppercase tracking-wider">Input Cost</span>
                        </div>
                        <p className="text-lg font-bold text-white tracking-tight">
                            {model.pricing ? formatPricing(model.pricing.prompt) : 'N/A'}
                        </p>
                    </div>
                    <div className="rounded-2xl bg-white/2 border border-white/5 p-4 group-hover:bg-emerald-500/2 transition-colors">
                        <div className="flex items-center gap-2 text-emerald-400 mb-2">
                            <Box className="h-4 w-4" />
                            <span className="text-[10px] font-bold uppercase tracking-wider">Output Cost</span>
                        </div>
                        <p className="text-lg font-bold text-white tracking-tight">
                            {model.pricing ? formatPricing(model.pricing.completion) : 'N/A'}
                        </p>
                    </div>
                </div>

                {/* Usage Example */}
                <div className="rounded-2xl bg-[#0a0a0f] border border-white/5 p-5 relative group/code overflow-hidden">
                    <div className="absolute inset-0 bg-sky-500/5 opacity-0 group-hover/code:opacity-100 transition-opacity" />
                    <p className="text-[10px] font-bold text-slate-600 uppercase tracking-[0.2em] mb-2 relative">Handshake Configuration</p>
                    <code className="text-sm font-mono text-sky-400 relative">
                        model: "{model.id}"
                    </code>
                </div>
            </div>
        </div>
    );
}
