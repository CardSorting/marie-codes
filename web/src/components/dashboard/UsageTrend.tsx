import type { UsageStats } from '../../lib/api';

interface UsageTrendProps {
    dailyUsage: UsageStats['dailyUsage'];
}

export function UsageTrend({ dailyUsage }: UsageTrendProps) {
    const maxCredits = Math.max(...dailyUsage.map(d => d.credits)) || 1;

    return (
        <div className="rounded-2xl border border-gray-800 bg-linear-to-b from-gray-900/50 to-black p-8">
            <div className="flex justify-between items-center mb-8">
                <h3 className="text-lg font-bold text-white">Credit Consumption (7D)</h3>
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-sm bg-purple-500" />
                        <span className="text-xs text-gray-400">Total Credits</span>
                    </div>
                </div>
            </div>
            <div className="flex items-end gap-3 h-48 px-2">
                {dailyUsage.map((day, i) => {
                    const height = (day.credits / maxCredits) * 100;
                    return (
                        <div key={i} className="flex-1 flex flex-col items-center gap-3 group relative">
                            <div className="absolute -top-12 scale-0 group-hover:scale-100 transition-transform bg-gray-800 text-white text-[11px] font-mono px-3 py-1.5 rounded-lg border border-gray-700 pointer-events-none z-20 shadow-xl">
                                {day.credits.toLocaleString()} credits
                            </div>
                            <div
                                className="w-full bg-purple-600/20 group-hover:bg-linear-to-t group-hover:from-purple-600 group-hover:to-pink-500 transition-all duration-300 rounded-t-md"
                                style={{ height: `${Math.max(height, 4)}%` }}
                            />
                            <span className="text-[10px] text-gray-500 font-medium uppercase tracking-wider">
                                {new Date(day.date).toLocaleDateString([], { weekday: 'short' })}
                            </span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
