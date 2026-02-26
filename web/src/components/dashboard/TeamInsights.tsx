import { Users, User, ArrowUpRight, TrendingUp } from 'lucide-react';
import type { UsageStats } from '../../lib/api';

interface TeamInsightsProps {
    team: NonNullable<UsageStats['account']['team']>;
    formatNumber: (num: number) => string;
}

export function TeamInsights({ team, formatNumber }: TeamInsightsProps) {
    const totalTeamCredits = team.memberStats.reduce((acc, m) => acc + m.credits, 0) || 1;

    return (
        <div className="rounded-2xl border border-gray-800 bg-linear-to-b from-gray-900/50 to-black p-8">
            <div className="flex justify-between items-center mb-8">
                <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-purple-500/10 text-purple-400">
                        <Users className="h-6 w-6" />
                    </div>
                    <div>
                        <h3 className="text-xl font-bold text-white leading-none mb-1">{team.name} Insights</h3>
                        <p className="text-xs text-gray-500 uppercase tracking-widest font-bold font-mono">Organization Analytics</p>
                    </div>
                </div>
                <div className="text-right">
                    <p className="text-[10px] text-gray-500 uppercase font-black tracking-tighter mb-1">Total Member Consumption</p>
                    <p className="text-2xl font-mono text-white font-bold">{formatNumber(totalTeamCredits)}</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {/* Seat Utilization Card */}
                <div className="p-6 rounded-2xl bg-linear-to-br from-indigo-500/10 to-purple-500/10 border border-purple-500/20 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-4 opacity-10">
                        <Users className="h-12 w-12 text-purple-400" />
                    </div>
                    <p className="text-xs font-bold text-gray-500 uppercase mb-4">Seat Utilization</p>
                    <div className="flex items-baseline gap-2">
                        <p className="text-3xl font-mono font-bold text-white">{team.seats.used}</p>
                        <p className="text-sm text-gray-500">/ {team.seats.total} seats filled</p>
                    </div>
                    <div className="mt-4 h-1.5 rounded-full bg-gray-800 overflow-hidden">
                        <div
                            className="h-full bg-linear-to-r from-indigo-500 to-purple-500 rounded-full transition-all duration-1000"
                            style={{ width: `${(team.seats.used / team.seats.total) * 100}%` }}
                        />
                    </div>
                </div>

                {/* Team KPIs */}
                <div className="p-6 rounded-2xl bg-white/5 border border-white/5 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                        <TrendingUp className="h-12 w-12 text-white" />
                    </div>
                    <p className="text-xs font-bold text-gray-500 uppercase mb-4">Most Active Member</p>
                    <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-purple-500/20 text-purple-400">
                            <User className="h-4 w-4" />
                        </div>
                        <p className="text-lg font-bold text-white truncate">{team.memberStats[0]?.name || 'N/A'}</p>
                    </div>
                    <p className="text-[11px] text-gray-500 mt-2">
                        Responsible for {Math.round((team.memberStats[0]?.credits / totalTeamCredits) * 100)}% of total usage
                    </p>
                </div>

                <div className="p-6 rounded-2xl bg-white/5 border border-white/5 relative overflow-hidden group">
                    <p className="text-xs font-bold text-gray-500 uppercase mb-4">Avg Consumption / Member</p>
                    <p className="text-3xl font-mono font-bold text-white">
                        {formatNumber(Math.round(totalTeamCredits / team.memberStats.length))}
                    </p>
                    <p className="text-[11px] text-gray-500 mt-2">Based on {team.memberStats.length} active members</p>
                </div>

                <div className="lg:col-span-1 flex flex-col justify-center">
                    <button className="w-full py-4 rounded-xl bg-purple-600 text-white text-sm font-bold hover:bg-purple-700 transition-all flex items-center justify-center gap-2 group shadow-lg shadow-purple-900/20">
                        Add Team Member <ArrowUpRight className="h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </button>
                </div>
            </div>

            {/* Member List Table */}
            <div className="overflow-hidden rounded-xl border border-gray-800 bg-black/20">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="border-b border-gray-800 bg-gray-900/50">
                            <th className="px-6 py-4 text-[10px] font-bold text-gray-500 uppercase tracking-widest">Member / Status</th>
                            <th className="px-6 py-4 text-[10px] font-bold text-gray-500 uppercase tracking-widest text-right">Consumption</th>
                            <th className="px-6 py-4 text-[10px] font-bold text-gray-500 uppercase tracking-widest text-right">Requests</th>
                            <th className="px-6 py-4 text-[10px] font-bold text-gray-500 uppercase tracking-widest text-right w-1/3">Share</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-800/50">
                        {team.memberStats.map((member) => {
                            const share = (member.credits / totalTeamCredits) * 100;
                            return (
                                <tr key={member.userId} className="hover:bg-white/5 transition-colors group">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="relative">
                                                <div className="h-8 w-8 rounded-full bg-gray-800 flex items-center justify-center text-xs font-bold text-gray-400">
                                                    {member.name.charAt(0)}
                                                </div>
                                                <div className={`absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-black ${member.status === 'active' ? 'bg-emerald-500' : 'bg-gray-500'
                                                    }`} />
                                            </div>
                                            <div>
                                                <p className="text-sm font-medium text-white">{member.name}</p>
                                                <p className="text-[10px] text-gray-500 uppercase font-bold">{member.status}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <span className="text-sm font-mono text-gray-300 font-bold">{formatNumber(member.credits)}</span>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <span className="text-sm text-gray-400">{member.requests.toLocaleString()}</span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3 justify-end">
                                            <div className="flex-1 h-1.5 max-w-[100px] rounded-full bg-gray-800 overflow-hidden">
                                                <div
                                                    className="h-full bg-purple-500 rounded-full group-hover:bg-pink-500 transition-colors"
                                                    style={{ width: `${share}%` }}
                                                />
                                            </div>
                                            <span className="text-xs font-mono text-gray-500 w-12 text-right">{share.toFixed(0)}%</span>
                                        </div>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
