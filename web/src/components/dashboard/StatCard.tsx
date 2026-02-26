import React from 'react';

interface StatCardProps {
    title: string;
    value: string;
    icon: React.ReactNode;
    color: string;
    suffix?: string;
    trend?: string;
}

export function StatCard({ title, value, icon, color, suffix, trend }: StatCardProps) {
    const colors: Record<string, string> = {
        purple: 'text-purple-400 bg-purple-500/10 border-purple-500/20',
        blue: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
        orange: 'text-orange-400 bg-orange-500/10 border-orange-500/20',
        green: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
        pink: 'text-pink-400 bg-pink-500/10 border-pink-500/20'
    };

    return (
        <div className="rounded-2xl border border-gray-800 bg-gray-900/40 p-6 hover:border-gray-700 transition-colors">
            <div className="flex items-center justify-between mb-4">
                <div className={`rounded-xl p-2.5 ${colors[color] || colors.purple}`}>
                    {icon}
                </div>
                {trend && (
                    <span className="text-[11px] font-bold text-gray-500 uppercase tracking-tight">{trend}</span>
                )}
            </div>
            <div>
                <p className="text-xs font-medium text-gray-500 uppercase tracking-widest mb-1">{title}</p>
                <div className="flex items-baseline gap-1">
                    <p className="text-2xl font-bold text-white tracking-tight">{value}</p>
                    {suffix && <span className="text-xs font-medium text-gray-500">{suffix}</span>}
                </div>
            </div>
        </div>
    );
}
