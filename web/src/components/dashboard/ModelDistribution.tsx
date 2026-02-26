import type { UsageStats } from '../../lib/api';

interface ModelDistributionProps {
    byModel: UsageStats['byModel'];
    formatNumber: (num: number) => string;
}

export function ModelDistribution({ byModel, formatNumber }: ModelDistributionProps) {
    const totalCredits = Object.values(byModel).reduce((acc, d) => acc + d.credits, 0) || 1;

    return (
        <div className="rounded-2xl border border-gray-800 bg-gray-900/30 p-8">
            <h3 className="text-lg font-bold text-white mb-6">Model Distribution</h3>
            <div className="space-y-6">
                {Object.entries(byModel).map(([model, data]) => {
                    const percent = (data.credits / totalCredits) * 100;
                    return (
                        <div key={model}>
                            <div className="flex justify-between items-center mb-2">
                                <div className="flex items-center gap-2">
                                    <div className="w-2 h-2 rounded-full bg-purple-500" />
                                    <span className="text-sm font-medium text-gray-300">{model}</span>
                                </div>
                                <div className="text-right">
                                    <span className="text-sm text-white font-medium">{formatNumber(data.credits)} credits</span>
                                    <span className="text-xs text-gray-500 block">{data.requests} requests</span>
                                </div>
                            </div>
                            <div className="h-2 rounded-full bg-gray-800 overflow-hidden">
                                <div
                                    className="h-full bg-purple-500 rounded-full transition-all duration-1000"
                                    style={{ width: `${Math.min(percent, 100)}%` }}
                                />
                            </div>
                        </div>
                    );
                })}
                {Object.keys(byModel).length === 0 && (
                    <p className="text-gray-500 text-sm text-center py-8">No model usage recorded yet.</p>
                )}
            </div>
        </div>
    );
}
