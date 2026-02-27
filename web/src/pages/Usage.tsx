import { useState } from 'react';
import { BarChart3, AlertCircle, LogIn, RefreshCw, Zap, Activity, Box, LayoutDashboard, Users, BookOpen, Brain } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { useAuth } from '../lib/AuthContext';
import { fetchUsageStats } from '../lib/api';

// Dashboard Components
import { HealthBanner } from '../components/dashboard/HealthBanner';
import { SmartInsights } from '../components/dashboard/SmartInsights';
import { StatCard } from '../components/dashboard/StatCard';
import { ModelDistribution } from '../components/dashboard/ModelDistribution';
import { TransactionLedger } from '../components/dashboard/TransactionLedger';
import { UsageTrend } from '../components/dashboard/UsageTrend';
import { TeamInsights } from '../components/dashboard/TeamInsights';
import { DashboardTabs } from '../components/dashboard/DashboardTabs';
import type { TabItem } from '../components/dashboard/DashboardTabs';

export function Usage() {
    const { user, loading: authLoading, signIn } = useAuth();
    const [activeTab, setActiveTab] = useState('overview');

    const { data: stats, isLoading: statsLoading, error: fetchError, refetch } = useQuery({
        queryKey: ['usageStats'],
        queryFn: async () => {
            const token = await user?.getIdToken();
            if (!token) throw new Error('Not authenticated');
            return fetchUsageStats(token);
        },
        enabled: !!user,
        staleTime: 1000 * 60 * 2, // 2 minutes
    });

    const formatNumber = (num: number) => {
        if (num >= 1000000) return `${(num / 1000000).toFixed(2)}M`;
        if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
        return num.toString();
    };

    if (!authLoading && !user) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#050508] p-4">
                <div className="max-w-md w-full glass-panel rounded-3xl p-10 text-center relative border-white/5">
                    <div className="absolute inset-0 bg-purple-500/5 blur-3xl rounded-full" />
                    <div className="relative">
                        <BarChart3 className="h-12 w-12 text-slate-600 mx-auto mb-6" />
                        <h2 className="text-2xl font-bold text-white mb-3">Cognitive Link Required</h2>
                        <p className="text-slate-400 mb-8 leading-relaxed">Please synchronize your mind before accessing neural analytics.</p>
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
                    <p className="text-rose-400 font-bold mb-2">Handshake Interrupted</p>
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

    const tabs: TabItem[] = [
        { id: 'overview', label: 'Overview', icon: LayoutDashboard },
        ...(stats?.account.team ? [{ id: 'team', label: 'Team', icon: Users, count: stats.account.team.seats.used }] : []),
        { id: 'activity', label: 'Activity', icon: BookOpen, count: stats?.ledger.recentTransactions.length },
    ];

    return (
        <div className="min-h-screen bg-[#050508] p-8 font-sans">
            <div className="mx-auto max-w-6xl">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 relative">
                    <div className="absolute -top-24 -left-24 w-96 h-96 bg-purple-500/10 blur-[120px] rounded-full pointer-events-none" />
                    <div className="relative">
                        <div className="flex items-center gap-2 text-sky-400 mb-3 animate-fade-in">
                            <Brain className="w-4 h-4" />
                            <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Neural Flux Dashboard</span>
                        </div>
                        <h1 className="text-5xl font-bold text-white mb-2 tracking-tight">Cognitive Analytics</h1>
                        <p className="text-slate-500 max-w-md leading-relaxed">Monitor your neural link velocity and cognitive credit distribution.</p>
                    </div>
                    {stats?.period && (
                        <div className="glass-panel p-5 px-8 rounded-2xl border-white/5 relative overflow-hidden group">
                            <div className="absolute inset-0 bg-sky-500/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                            <p className="text-[10px] text-slate-500 uppercase font-bold tracking-[0.2em] mb-1 relative">Synchronization Period</p>
                            <p className="text-sm text-white font-mono relative tracking-tight">
                                {new Date(stats.period.start).toLocaleDateString()} — {new Date(stats.period.end).toLocaleDateString()}
                            </p>
                        </div>
                    )}
                </div>

                {statsLoading ? (
                    <div className="flex items-center justify-center py-24">
                        <RefreshCw className="w-10 h-10 text-sky-500 animate-spin" />
                    </div>
                ) : stats ? (
                    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-8 duration-1000">
                        {/* High-Level Feedback */}
                        <HealthBanner health={stats.account.health} balance={stats.plan.currentUsage.balance} />

                        {/* Navigation Tabs */}
                        <DashboardTabs
                            tabs={tabs}
                            activeTab={activeTab}
                            onChange={setActiveTab}
                        />

                        {/* Tab Content */}
                        <div className="min-h-[400px]">
                            {activeTab === 'overview' && (
                                <div className="space-y-10 animate-in fade-in duration-700">
                                    {/* Overview Grid */}
                                    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                                        <div className="lg:col-span-3 space-y-8">
                                            {/* Quick Stats */}
                                            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                                                <StatCard
                                                    title="Cognitive Credits"
                                                    value={formatNumber(stats.plan.currentUsage.balance)}
                                                    icon={<Zap className="h-5 w-5 text-sky-400" />}
                                                    color="sky"
                                                    trend={`${stats.plan.currentUsage.percentUsed.toFixed(1)}% manifested`}
                                                />
                                                <StatCard
                                                    title="Neural Velocity"
                                                    value={stats.plan.projection.velocityCreditsPerHour}
                                                    icon={<Activity className="h-5 w-5 text-purple-400" />}
                                                    color="purple"
                                                    suffix=" c/hr"
                                                />
                                                <StatCard
                                                    title="Mind Complexity"
                                                    value={stats.requests > 0 ? Math.round(stats.totalTokens / stats.requests).toString() : '0'}
                                                    icon={<Box className="h-5 w-5 text-emerald-400" />}
                                                    color="emerald"
                                                    suffix=" t/req"
                                                />
                                            </div>

                                            {/* Trends & Distribution */}
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                                <ModelDistribution byModel={stats.byModel} formatNumber={formatNumber} />
                                                <UsageTrend dailyUsage={stats.dailyUsage} />
                                            </div>
                                        </div>

                                        <div className="lg:col-span-1 space-y-8">
                                            <div className="glass-panel rounded-3xl p-8 border-white/5">
                                                <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mb-6">Cognitive Actions</h3>
                                                <div className="space-y-4">
                                                    <button className="w-full py-4 px-4 rounded-2xl bg-sky-500 text-white text-sm font-bold hover:bg-sky-400 transition-all shadow-[0_0_20px_-5px_rgba(14,165,233,0.5)] active:scale-[0.98]">
                                                        Manifest Credits
                                                    </button>
                                                    <button className="w-full py-4 px-4 rounded-2xl bg-white/5 text-slate-300 text-sm font-bold hover:bg-white/10 transition-all border border-white/10 active:scale-[0.98]">
                                                        Evolve Plan
                                                    </button>
                                                </div>
                                            </div>
                                            <div className="glass-panel rounded-3xl p-8 border-white/5 relative overflow-hidden group">
                                                <div className="absolute inset-0 bg-sky-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                                                <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mb-2 relative">Neural State</h3>
                                                <p className="text-xl font-bold text-white mb-4 capitalize relative">
                                                    {stats.account.health.status}
                                                </p>
                                                <div className="h-2 rounded-full bg-white/5 overflow-hidden relative">
                                                    <div
                                                        className={`h-full rounded-full transition-all duration-1000 ${stats.account.health.status === 'green' ? 'bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]' : stats.account.health.status === 'yellow' ? 'bg-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.5)]' : 'bg-rose-500 shadow-[0_0_10px_rgba(244,63,94,0.5)]'
                                                            }`}
                                                        style={{ width: stats.account.health.status === 'green' ? '100%' : stats.account.health.status === 'yellow' ? '50%' : '10%' }}
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Insights */}
                                    <div className="space-y-6">
                                        <div className="flex items-center gap-3 ml-2">
                                            <div className="w-1 h-4 bg-sky-500 rounded-full" />
                                            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em]">Smart Insights & Optimization</h3>
                                        </div>
                                        <SmartInsights insights={stats.account.insights} />
                                        {stats.account.insights.length === 0 && (
                                            <div className="glass-panel rounded-3xl border-dashed border-white/10 bg-white/2 p-16 text-center">
                                                <p className="text-slate-500 text-sm font-medium">No insights available at this cognitive level. Continue normal activity to generate neural patterns.</p>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            )}

                            {activeTab === 'team' && stats.account.team && (
                                <div className="animate-in fade-in duration-700">
                                    <TeamInsights team={stats.account.team} formatNumber={formatNumber} />
                                </div>
                            )}

                            {activeTab === 'activity' && (
                                <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 animate-in fade-in duration-700">
                                    <div className="lg:col-span-2">
                                        <TransactionLedger ledger={stats.ledger} />
                                    </div>
                                    <div className="lg:col-span-1 space-y-10">
                                        <div className="p-8 rounded-3xl glass-panel border-white/5 relative overflow-hidden">
                                            <div className="absolute top-0 right-0 p-4 opacity-10">
                                                <BookOpen className="w-12 h-12 text-sky-400" />
                                            </div>
                                            <h3 className="text-sm font-bold text-white mb-6">Neural Link Guidelines</h3>
                                            <ul className="space-y-5">
                                                {[
                                                    'Cognitive credits are manifested in real-time.',
                                                    'Neural flux is weighted by model complexity indices.',
                                                    'Contact the Architect if link sync anomalies persist.'
                                                ].map((tip, i) => (
                                                    <li key={i} className="text-xs text-slate-400 flex gap-4 leading-relaxed">
                                                        <span className="text-sky-400 font-bold shrink-0">0{i + 1}</span>
                                                        {tip}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                ) : (
                    <div className="glass-panel rounded-3xl border-white/5 p-20 text-center">
                        <BarChart3 className="h-12 w-12 text-slate-600 mx-auto mb-6" />
                        <p className="text-slate-400 mb-8">No neural activity detected in this cycle.</p>
                        <button
                            onClick={() => refetch()}
                            className="text-sky-400 hover:text-sky-300 text-sm font-bold flex items-center gap-2 mx-auto transition-all active:scale-95"
                        >
                            <RefreshCw className="h-4 w-4" /> Synchronize Link
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}