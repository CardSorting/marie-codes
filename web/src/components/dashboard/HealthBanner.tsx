import { ShieldCheck, AlertCircle } from 'lucide-react';

interface HealthBannerProps {
    health: {
        status: 'green' | 'yellow' | 'red';
        reason: string;
    };
    balance: number;
}

export function HealthBanner({ health, balance }: HealthBannerProps) {
    const config = {
        green: {
            icon: <ShieldCheck className="h-5 w-5 text-emerald-400" />,
            bg: 'bg-emerald-500/10',
            border: 'border-emerald-500/20',
            text: 'text-emerald-400',
            label: 'Healthy'
        },
        yellow: {
            icon: <AlertCircle className="h-5 w-5 text-amber-400" />,
            bg: 'bg-amber-500/10',
            border: 'border-amber-500/20',
            text: 'text-amber-400',
            label: 'Action Required'
        },
        red: {
            icon: <AlertCircle className="h-5 w-5 text-rose-400" />,
            bg: 'bg-rose-500/10',
            border: 'border-rose-500/20',
            text: 'text-rose-400',
            label: 'Critical'
        }
    }[health.status];

    return (
        <div className={`p-5 rounded-2xl border ${config.border} ${config.bg} flex items-center justify-between`}>
            <div className="flex items-center gap-4">
                <div className={`p-2.5 rounded-xl bg-black/20 ${config.text}`}>
                    {config.icon}
                </div>
                <div>
                    <div className="flex items-center gap-2">
                        <span className={`text-xs font-bold uppercase tracking-widest ${config.text}`}>{config.label}</span>
                        <span className="text-gray-500">•</span>
                        <span className="text-white text-sm font-medium">{health.reason}</span>
                    </div>
                    <p className="text-gray-400 text-xs mt-0.5">Account standing is monitored based on current credit velocity and remaining balance.</p>
                </div>
            </div>
            <div className="text-right hidden md:block">
                <p className="text-[10px] text-gray-500 uppercase font-bold tracking-tight">Current Balance</p>
                <p className="text-xl font-mono text-white mt-0.5">{balance.toLocaleString()}</p>
            </div>
        </div>
    );
}
