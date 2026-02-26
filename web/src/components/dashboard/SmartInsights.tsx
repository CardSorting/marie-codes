import { Zap, Activity } from 'lucide-react';
import type { UsageStats } from '../../lib/api';

interface SmartInsightsProps {
    insights: UsageStats['account']['insights'];
}

export function SmartInsights({ insights }: SmartInsightsProps) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {insights.map((insight, i) => (
                <div key={i} className="rounded-2xl border border-gray-800 bg-linear-to-br from-gray-900/50 to-black p-6 flex gap-5 group items-start">
                    <div className={`p-3 rounded-xl shrink-0 ${insight.type === 'optimization' ? 'bg-purple-500/20 text-purple-400' :
                            insight.type === 'warning' ? 'bg-rose-500/20 text-rose-400' : 'bg-blue-500/20 text-blue-400'
                        }`}>
                        {insight.type === 'optimization' ? <Zap className="h-5 w-5" /> : <Activity className="h-5 w-5" />}
                    </div>
                    <div>
                        <div className="flex items-center gap-3 mb-1.5">
                            <h4 className="text-sm font-bold text-white">{insight.title}</h4>
                            <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-tighter ${insight.impact === 'high' ? 'bg-rose-500/20 text-rose-400' :
                                    insight.impact === 'medium' ? 'bg-amber-500/20 text-amber-400' : 'bg-emerald-500/20 text-emerald-400'
                                }`}>
                                {insight.impact} IMPACT
                            </span>
                        </div>
                        <p className="text-sm text-gray-400 leading-relaxed">{insight.message}</p>
                    </div>
                </div>
            ))}
        </div>
    );
}
