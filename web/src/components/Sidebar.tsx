import { NavLink } from 'react-router-dom';
import {
    Home,
    Box,
    FileText,
    BarChart3,
    LogIn,
    LogOut,
    User,
    Brain,
    Shield
} from 'lucide-react';
import { useAuth } from '../lib/AuthContext';

const navItems = [
    { to: '/', icon: Home, label: 'Neural Link' },
    { to: '/models', icon: Box, label: 'Model Spec' },
    { to: '/pricing', icon: Brain, label: 'Cognitive Investment' },
    { to: '/developers/api-keys', icon: Shield, label: 'Neural Keys' },
    { to: '/docs', icon: FileText, label: 'Interface Docs' },
    { to: '/developers/usage', icon: BarChart3, label: 'Neural Flux' },
];

interface SidebarProps {
    isCollapsed?: boolean;
}

export function Sidebar({ isCollapsed = false }: SidebarProps) {
    const { user, loading, signIn, signOut } = useAuth();

    return (
        <aside className={`fixed left-0 top-0 z-40 h-screen border-r border-white/5 bg-[#050508]/95 backdrop-blur-xl transition-all duration-300 ${isCollapsed ? 'w-20' : 'w-64'}`}>
            <div className="flex h-full flex-col">
                {/* Logo */}
                <div className={`flex items-center gap-3 border-b border-white/5 py-6 ${isCollapsed ? 'justify-center px-4' : 'px-6'}`}>
                    <div className="p-1.5 rounded-lg bg-sky-500/10 ring-1 ring-sky-500/20">
                        <Brain className="h-6 w-6 text-sky-400 shrink-0" />
                    </div>
                    {!isCollapsed && <span className="text-xl font-bold text-white whitespace-nowrap tracking-tight">MarieCoder</span>}
                </div>

                {/* Navigation */}
                <nav className="flex-1 space-y-1 px-3 py-6">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.to}
                            to={item.to}
                            className={({ isActive }) =>
                                `flex items-center gap-3 rounded-xl py-3 text-sm font-bold transition-all ${isCollapsed ? 'justify-center px-2' : 'px-4'} ${isActive
                                    ? 'bg-sky-500/10 text-sky-400 shadow-[inset_0_0_20px_rgba(14,165,233,0.05)]'
                                    : 'text-slate-400 hover:bg-white/5 hover:text-white'
                                }`
                            }
                            title={isCollapsed ? item.label : undefined}
                        >
                            <item.icon className="h-5 w-5 shrink-0" />
                            {!isCollapsed && <span className="whitespace-nowrap">{item.label}</span>}
                        </NavLink>
                    ))}
                </nav>

                {/* User Section */}
                <div className={`border-t border-white/5 py-4 ${isCollapsed ? 'px-2' : 'px-4'}`}>
                    {loading ? (
                        <div className="flex items-center justify-center py-2">
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-sky-500" />
                        </div>
                    ) : user ? (
                        <div className="space-y-2">
                            <div className={`flex items-center gap-3 py-2 ${isCollapsed ? 'justify-center px-0' : 'px-2'}`}>
                                {user.photoURL ? (
                                    <img
                                        src={user.photoURL}
                                        alt={user.displayName || 'User'}
                                        className="h-8 w-8 rounded-full shrink-0 border border-white/10"
                                    />
                                ) : (
                                    <div className="h-8 w-8 rounded-full bg-sky-500/10 border border-sky-500/20 flex items-center justify-center shrink-0">
                                        <User className="h-4 w-4 text-sky-400" />
                                    </div>
                                )}
                                {!isCollapsed && (
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-bold text-white truncate">
                                            {user.displayName || 'User'}
                                        </p>
                                        <p className="text-[10px] text-slate-500 truncate font-mono">
                                            {user.email}
                                        </p>
                                    </div>
                                )}
                            </div>
                            <button
                                onClick={signOut}
                                className={`flex items-center gap-2 rounded-xl py-2 text-xs font-bold text-slate-500 hover:bg-white/5 hover:text-white transition-colors ${isCollapsed ? 'justify-center px-0' : 'w-full px-2'}`}
                                title={isCollapsed ? "Sever Link" : undefined}
                            >
                                <LogOut className="h-4 w-4 shrink-0" />
                                {!isCollapsed && <span>Sever Link</span>}
                            </button>
                        </div>
                    ) : (
                        <button
                            onClick={signIn}
                            className={`flex items-center gap-2 rounded-xl bg-sky-500 py-3 text-sm font-bold text-white hover:bg-sky-400 transition-all ${isCollapsed ? 'justify-center px-0' : 'w-full px-4'}`}
                            title={isCollapsed ? "Establish Link" : undefined}
                        >
                            <LogIn className="h-4 w-4 shrink-0" />
                            {!isCollapsed && <span className="whitespace-nowrap">Establish Link</span>}
                        </button>
                    )}
                </div>

                {/* Footer */}
                {!isCollapsed && (
                    <div className="border-t border-white/5 px-6 py-4">
                        <p className="text-[10px] font-bold text-slate-600 uppercase tracking-widest mb-1">
                            © 2026 MarieCoder
                        </p>
                        <p className="text-[10px] text-slate-700 font-mono">
                            Powered by Google Vertex AI
                        </p>
                    </div>
                )}
            </div>
        </aside>
    );
}
