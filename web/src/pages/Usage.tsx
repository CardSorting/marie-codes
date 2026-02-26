import { useState } from 'react';
import { BarChart3, AlertCircle, LogIn, RefreshCw, Zap, Activity, Box, LayoutDashboard, Users, BookOpen } from 'lucide-react';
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
            <div className="min-h-screen p-8">
                <div className="mx-auto max-w-6xl">
                    <div className="rounded-xl border border-gray-800 bg-gray-900/30 p-12 text-center">
                        <BarChart3 className="h-12 w-12 text-gray-600 mx-auto mb-4" />
                        <h2 className="text-xl font-semibold text-white mb-2">Sign In Required</h2>
                        <p className="text-gray-400 mb-6">Please sign in to view your usage statistics.</p>
                        <button
                            onClick={signIn}
                            className="inline-flex items-center gap-2 rounded-lg bg-purple-600 px-6 py-3 text-sm font-medium text-white hover:bg-purple-700 transition-colors"
                        >
                            <LogIn className="h-4 w-4" /> Sign in with Google
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    if (authLoading) {
        return (
            <div className="min-h-screen p-8 flex items-center justify-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-500" />
            </div>
        );
    }

    if (fetchError) {
        return (
            <div className="min-h-screen p-8">
                <div className="mx-auto max-w-6xl">
                    <div className="rounded-xl border border-red-800 bg-red-900/20 p-6 text-center">
                        <AlertCircle className="h-12 w-12 text-red-400 mx-auto mb-4" />
                        <p className="text-red-400 font-medium mb-2">Failed to load statistics</p>
                        <p className="text-gray-400 text-sm mb-4">
                            {fetchError instanceof Error ? fetchError.message : 'An error occurred'}
                        </p>
                        <button
                            onClick={() => refetch()}
                            className="inline-flex items-center gap-2 rounded-lg bg-gray-800 px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 transition-colors"
                        >
                            <RefreshCw className="h-4 w-4" /> Try Again
                        </button>
                    </div>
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
        <div className="min-h-screen p-8">
            <div className="mx-auto max-w-6xl">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-white mb-2">Usage & Analytics</h1>
                        <p className="text-gray-400">Monitor credit consumption and team performance.</p>
                    </div>
                    {stats?.period && (
                        <div className="md:text-right">
                            <p className="text-xs text-gray-500 uppercase font-bold tracking-widest mb-1">Billing Period</p>
                            <p className="text-sm text-white font-medium">
                                {new Date(stats.period.start).toLocaleDateString()} — {new Date(stats.period.end).toLocaleDateString()}
                            </p>
                        </div>
                    )}
                </div>

                {statsLoading ? (
                    <div className="flex items-center justify-center py-24">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500" />
                    </div>
                ) : stats ? (
                    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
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
                                <div className="space-y-8 animate-in fade-in duration-500">
                                    {/* Overview Grid */}
                                    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                                        <div className="lg:col-span-3 space-y-6">
                                            {/* Quick Stats */}
                                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                                <StatCard
                                                    title="Available Credits"
                                                    value={formatNumber(stats.plan.currentUsage.balance)}
                                                    icon={<Zap className="h-5 w-5 text-purple-400" />}
                                                    color="purple"
                                                    trend={`${stats.plan.currentUsage.percentUsed.toFixed(1)}% used`}
                                                />
                                                <StatCard
                                                    title="Velocity"
                                                    value={stats.plan.projection.velocityCreditsPerHour}
                                                    icon={<Activity className="h-5 w-5 text-blue-400" />}
                                                    color="blue"
                                                    suffix=" c/hr"
                                                />
                                                <StatCard
                                                    title="Complexity"
                                                    value={stats.requests > 0 ? Math.round(stats.totalTokens / stats.requests).toString() : '0'}
                                                    icon={<Box className="h-5 w-5 text-pink-400" />}
                                                    color="pink"
                                                    suffix=" t/req"
                                                />
                                            </div>

                                            {/* Trends & Distribution */}
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                                <ModelDistribution byModel={stats.byModel} formatNumber={formatNumber} />
                                                <UsageTrend dailyUsage={stats.dailyUsage} />
                                            </div>
                                        </div>

                                        <div className="lg:col-span-1 space-y-6">
                                            <div className="rounded-2xl border border-gray-800 bg-gray-900/30 p-6">
                                                <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4">Quick Actions</h3>
                                                <div className="space-y-4">
                                                    <button className="w-full py-2.5 px-4 rounded-xl bg-purple-600 text-white text-sm font-bold hover:bg-purple-700 transition-colors shadow-lg shadow-purple-900/20">
                                                        Refill Credits
                                                    </button>
                                                    <button className="w-full py-2.5 px-4 rounded-xl bg-gray-800 text-gray-300 text-sm font-bold hover:bg-gray-700 transition-colors border border-gray-700">
                                                        Manage Plan
                                                    </button>
                                                </div>
                                            </div>
                                            <div className="rounded-2xl border border-gray-800 bg-gray-900/30 p-6">
                                                <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Account Status</h3>
                                                <p className="text-lg font-bold text-white mb-2 capitalize">
                                                    {stats.account.health.status}
                                                </p>
                                                <div className="h-1.5 rounded-full bg-gray-800 overflow-hidden">
                                                    <div
                                                        className={`h-full rounded-full transition-all duration-1000 ${stats.account.health.status === 'green' ? 'bg-emerald-500' : stats.account.health.status === 'yellow' ? 'bg-amber-500' : 'bg-rose-500'
                                                            }`}
                                                        style={{ width: stats.account.health.status === 'green' ? '100%' : stats.account.health.status === 'yellow' ? '50%' : '10%' }}
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Insights */}
                                    <div className="space-y-4">
                                        <h3 className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em] ml-2">Smart Insights & Optimization</h3>
                                        <SmartInsights insights={stats.account.insights} />
                                        {stats.account.insights.length === 0 && (
                                            <div className="rounded-2xl border border-dashed border-gray-800 bg-gray-900/10 p-12 text-center">
                                                <p className="text-gray-500 text-sm">No insights available at this time. Keep using the platform to generate analytics.</p>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            )}

                            {activeTab === 'team' && stats.account.team && (
                                <div className="animate-in fade-in duration-500">
                                    <TeamInsights team={stats.account.team} formatNumber={formatNumber} />
                                </div>
                            )}

                            {activeTab === 'activity' && (
                                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-in fade-in duration-500">
                                    <div className="lg:col-span-2">
                                        <TransactionLedger ledger={stats.ledger} />
                                    </div>
                                    <div className="lg:col-span-1 space-y-6">
                                        <div className="p-6 rounded-2xl border border-gray-800 bg-gray-900/30">
                                            <h3 className="text-sm font-bold text-white mb-4">Activity Log Tips</h3>
                                            <ul className="space-y-3">
                                                <li className="text-xs text-gray-500 flex gap-2">
                                                    <span className="text-purple-400 font-bold">•</span>
                                                    Credits are deducted in real-time as you generate code.
                                                </li>
                                                <li className="text-xs text-gray-500 flex gap-2">
                                                    <span className="text-purple-400 font-bold">•</span>
                                                    Usage is weighted by model complexity.
                                                </li>
                                                <li className="text-xs text-gray-500 flex gap-2">
                                                    <span className="text-purple-400 font-bold">•</span>
                                                    Contact support if you see any discrepancies.
                                                </li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                ) : (
                    <div className="rounded-xl border border-gray-800 bg-gray-900/30 p-12 text-center">
                        <BarChart3 className="h-12 w-12 text-gray-600 mx-auto mb-4" />
                        <p className="text-gray-400">No usage data available yet.</p>
                        <button
                            onClick={() => refetch()}
                            className="mt-4 text-purple-400 hover:text-purple-300 text-sm font-medium flex items-center gap-2 mx-auto"
                        >
                            <RefreshCw className="h-3 w-3" /> Refresh Data
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}