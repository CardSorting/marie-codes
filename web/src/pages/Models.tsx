import { useState } from 'react';
import { Copy, Check, Zap, Clock, DollarSign, AlertCircle, RefreshCw } from 'lucide-react';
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
            <div className="min-h-screen p-8">
                <div className="mx-auto max-w-6xl">
                    <div className="rounded-xl border border-red-800 bg-red-900/20 p-6 text-center">
                        <AlertCircle className="h-12 w-12 text-red-400 mx-auto mb-4" />
                        <p className="text-red-400 font-medium mb-2">Failed to load models</p>
                        <p className="text-gray-400 text-sm mb-4">
                            {error instanceof Error ? error.message : 'An error occurred while fetching models'}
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
            <div className="mx-auto max-w-6xl">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-white mb-2">Models</h1>
                    <p className="text-gray-400">
                        Browse and use the latest Gemini models through our OpenAI-compatible API.
                    </p>
                </div>

                {/* Models Grid */}
                {isLoading ? (
                    <div className="flex items-center justify-center py-12">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-500" />
                    </div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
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
                <div className="mt-8 rounded-xl border border-gray-800 bg-gray-900/30 p-6">
                    <h3 className="text-lg font-semibold text-white mb-3">About Model Pricing</h3>
                    <p className="text-gray-400 text-sm mb-4">
                        All pricing is per-token. Context length indicates the maximum number of tokens
                        the model can process in a single request. Gemini models support up to 1 million tokens,
                        enabling analysis of large documents and codebases.
                    </p>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                        <Clock className="h-4 w-4" />
                        <span>Prices are subject to change based on Vertex AI pricing</span>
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
        <div className="rounded-xl border border-gray-800 bg-gray-900/50 overflow-hidden">
            {/* Model Header */}
            <div className="p-6 border-b border-gray-800">
                <div className="flex items-start justify-between mb-4">
                    <div>
                        <h3 className="text-xl font-semibold text-white mb-1">
                            {model.name}
                        </h3>
                        <p className="text-gray-400 text-sm">by {model.owned_by}</p>
                    </div>
                    <button
                        onClick={handleCopy}
                        className="flex items-center gap-1.5 rounded-lg bg-gray-800 px-3 py-1.5 text-sm text-gray-300 hover:bg-gray-700 transition-colors"
                    >
                        {copiedId === model.id ? (
                            <>
                                <Check className="h-4 w-4 text-green-400" />
                                Copied
                            </>
                        ) : (
                            <>
                                <Copy className="h-4 w-4" />
                                {model.id}
                            </>
                        )}
                    </button>
                </div>
            </div>

            {/* Model Stats */}
            <div className="p-6">
                <div className="grid grid-cols-3 gap-4 mb-6">
                    <div className="rounded-lg bg-gray-800/50 p-3">
                        <div className="flex items-center gap-2 text-purple-400 mb-1">
                            <Zap className="h-4 w-4" />
                            <span className="text-xs">Context</span>
                        </div>
                        <p className="text-lg font-semibold text-white">
                            {formatContext(model.context_length)}
                        </p>
                    </div>
                    <div className="rounded-lg bg-gray-800/50 p-3">
                        <div className="flex items-center gap-2 text-blue-400 mb-1">
                            <DollarSign className="h-4 w-4" />
                            <span className="text-xs">Prompt</span>
                        </div>
                        <p className="text-lg font-semibold text-white">
                            {model.pricing ? formatPricing(model.pricing.prompt) : 'N/A'}
                        </p>
                    </div>
                    <div className="rounded-lg bg-gray-800/50 p-3">
                        <div className="flex items-center gap-2 text-green-400 mb-1">
                            <DollarSign className="h-4 w-4" />
                            <span className="text-xs">Completion</span>
                        </div>
                        <p className="text-lg font-semibold text-white">
                            {model.pricing ? formatPricing(model.pricing.completion) : 'N/A'}
                        </p>
                    </div>
                </div>

                {/* Usage Example */}
                <div className="rounded-lg bg-gray-950 p-4">
                    <p className="text-xs text-gray-500 mb-2">Usage:</p>
                    <code className="text-sm text-gray-300">
                        model: "{model.id}"
                    </code>
                </div>
            </div>
        </div>
    );
}
