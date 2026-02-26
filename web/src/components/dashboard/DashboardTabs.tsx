import type { LucideIcon } from 'lucide-react';

export interface TabItem {
    id: string;
    label: string;
    icon: LucideIcon;
    count?: number;
}

interface DashboardTabsProps {
    tabs: TabItem[];
    activeTab: string;
    onChange: (id: string) => void;
}

export function DashboardTabs({ tabs, activeTab, onChange }: DashboardTabsProps) {
    return (
        <div className="flex items-center gap-1 p-1 rounded-xl bg-gray-900/50 border border-gray-800 w-fit mb-8">
            {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;

                return (
                    <button
                        key={tab.id}
                        onClick={() => onChange(tab.id)}
                        className={`
                            relative flex items-center gap-2.5 px-5 py-2.5 rounded-lg text-sm font-bold transition-all duration-300
                            ${isActive
                                ? 'text-white bg-gray-800 shadow-lg'
                                : 'text-gray-500 hover:text-gray-300 hover:bg-gray-800/50'}
                        `}
                    >
                        <Icon className={`h-4 w-4 ${isActive ? 'text-purple-400' : ''}`} />
                        <span>{tab.label}</span>
                        {tab.count !== undefined && (
                            <span className={`
                                ml-1 px-1.5 py-0.5 rounded-md text-[10px] font-black font-mono
                                ${isActive ? 'bg-purple-500/20 text-purple-400' : 'bg-gray-800 text-gray-600'}
                            `}>
                                {tab.count}
                            </span>
                        )}
                        {isActive && (
                            <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-8 h-1 bg-purple-500 rounded-full blur-[2px]" />
                        )}
                    </button>
                );
            })}
        </div>
    );
}
