import type { LucideIcon } from 'lucide-react';

interface InfoPageProps {
    title: string;
    subtitle?: string;
    icon?: LucideIcon;
    children: React.ReactNode;
}

export function InfoPage({ title, subtitle, icon: Icon, children }: InfoPageProps) {
    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <div className="relative overflow-hidden border-b border-gray-800 bg-linear-to-b from-gray-900 to-gray-950">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,var(--tw-gradient-stops))] from-purple-900/10 via-transparent to-transparent" />
                <div className="relative mx-auto max-w-6xl px-8 py-16">
                    <div className="flex items-center gap-4 mb-4">
                        {Icon && (
                            <div className="rounded-xl bg-purple-500/10 p-3">
                                <Icon className="h-8 w-8 text-purple-400" />
                            </div>
                        )}
                        <div>
                            <h1 className="text-4xl font-bold text-white tracking-tight">{title}</h1>
                            {subtitle && <p className="text-gray-400 mt-2">{subtitle}</p>}
                        </div>
                    </div>
                </div>
            </div>

            {/* Content Section */}
            <div className="mx-auto max-w-4xl px-8 py-16">
                <div className="prose prose-invert prose-purple max-w-none">
                    {children}
                </div>
            </div>
        </div>
    );
}
