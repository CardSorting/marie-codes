import { NavLink } from 'react-router-dom';
import {
    Home,
    Box,
    Key,
    FileText,
    BarChart3,
    Zap,
    LogIn,
    LogOut,
    User,
} from 'lucide-react';
import { useAuth } from '../lib/AuthContext';

const navItems = [
    { to: '/', icon: Home, label: 'Home' },
    { to: '/models', icon: Box, label: 'Models' },
    { to: '/developers/api-keys', icon: Key, label: 'API Keys' },
    { to: '/docs', icon: FileText, label: 'Documentation' },
    { to: '/developers/usage', icon: BarChart3, label: 'Usage' },
];

interface SidebarProps {
    isCollapsed?: boolean;
}

export function Sidebar({ isCollapsed = false }: SidebarProps) {
    const { user, loading, signIn, signOut } = useAuth();

    return (
        <aside className={`fixed left-0 top-0 z-40 h-screen border-r border-gray-800 bg-gray-900/95 backdrop-blur-sm transition-all duration-300 ${isCollapsed ? 'w-20' : 'w-64'}`}>
            <div className="flex h-full flex-col">
                {/* Logo */}
                <div className={`flex items-center gap-2 border-b border-gray-800 py-4 ${isCollapsed ? 'justify-center px-4' : 'px-6'}`}>
                    <Zap className="h-8 w-8 text-purple-500 shrink-0" />
                    {!isCollapsed && <span className="text-xl font-bold text-white whitespace-nowrap">MarieCoder</span>}
                </div>

                {/* Navigation */}
                <nav className="flex-1 space-y-1 px-3 py-4">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.to}
                            to={item.to}
                            className={({ isActive }) =>
                                `flex items-center gap-3 rounded-lg py-2.5 text-sm font-medium transition-colors ${isCollapsed ? 'justify-center px-2' : 'px-4'} ${isActive
                                    ? 'bg-purple-500/10 text-purple-400'
                                    : 'text-gray-400 hover:bg-gray-800 hover:text-white'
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
                <div className={`border-t border-gray-800 py-4 ${isCollapsed ? 'px-2' : 'px-4'}`}>
                    {loading ? (
                        <div className="flex items-center justify-center py-2">
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-purple-500" />
                        </div>
                    ) : user ? (
                        <div className="space-y-2">
                            <div className={`flex items-center gap-3 py-2 ${isCollapsed ? 'justify-center px-0' : 'px-2'}`}>
                                {user.photoURL ? (
                                    <img
                                        src={user.photoURL}
                                        alt={user.displayName || 'User'}
                                        className="h-8 w-8 rounded-full shrink-0"
                                    />
                                ) : (
                                    <div className="h-8 w-8 rounded-full bg-purple-500/20 flex items-center justify-center shrink-0">
                                        <User className="h-4 w-4 text-purple-400" />
                                    </div>
                                )}
                                {!isCollapsed && (
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-medium text-white truncate">
                                            {user.displayName || 'User'}
                                        </p>
                                        <p className="text-xs text-gray-500 truncate">
                                            {user.email}
                                        </p>
                                    </div>
                                )}
                            </div>
                            <button
                                onClick={signOut}
                                className={`flex items-center gap-2 rounded-lg py-2 text-sm text-gray-400 hover:bg-gray-800 hover:text-white transition-colors ${isCollapsed ? 'justify-center px-0' : 'w-full px-2'}`}
                                title={isCollapsed ? "Sign Out" : undefined}
                            >
                                <LogOut className="h-4 w-4 shrink-0" />
                                {!isCollapsed && <span>Sign Out</span>}
                            </button>
                        </div>
                    ) : (
                        <button
                            onClick={signIn}
                            className={`flex items-center gap-2 rounded-lg bg-purple-600 py-2.5 text-sm font-medium text-white hover:bg-purple-700 transition-colors ${isCollapsed ? 'justify-center px-0' : 'w-full px-4'}`}
                            title={isCollapsed ? "Sign In" : undefined}
                        >
                            <LogIn className="h-4 w-4 shrink-0" />
                            {!isCollapsed && <span className="whitespace-nowrap">Sign In</span>}
                        </button>
                    )}
                </div>

                {/* Footer */}
                {!isCollapsed && (
                    <div className="border-t border-gray-800 px-6 py-3">
                        <p className="text-xs text-gray-500">
                            © 2026 MarieCoder
                        </p>
                        <p className="text-xs text-gray-600">
                            Powered by Vertex AI
                        </p>
                    </div>
                )}
            </div>
        </aside>
    );
}
