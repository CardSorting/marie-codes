import { NavLink } from 'react-router-dom';
import { BookOpen, Code2, Terminal, Shield, AlertTriangle, Cpu, Layers, Zap, ScrollText, Wrench, ClipboardCheck } from 'lucide-react';

interface DocsLinkItem {
    label: string;
    to: string;
    icon: any;
}

interface DocsSection {
    title: string;
    items: DocsLinkItem[];
    separator?: boolean;
}

type DocsSidebarItem = DocsLinkItem | DocsSection;

const docsLinks: DocsSidebarItem[] = [
    { label: 'Overview', to: '/docs', icon: BookOpen },
    { label: 'SDKs & Libraries', to: '/docs/sdks', icon: Terminal },
    {
        title: 'Project Guide',
        items: [
            { label: 'Project Overview', to: '/docs/project-overview', icon: BookOpen },
            { label: 'Architecture', to: '/docs/project-architecture', icon: Layers },
            { label: 'Knowledge Base', to: '/knowledge-base', icon: Zap },
        ]
    },
    {
        title: 'Technical Manual',
        items: [
            { label: 'Standard Protocols', to: '/docs/technical-manual', icon: ScrollText },
            { label: 'KonMari Standards', to: '/docs/technical-manual#standards', icon: ClipboardCheck },
        ]
    },
    {
        title: 'Agent Internals',
        items: [
            { label: 'Control Plane', to: '/docs/agent-control-plane', icon: Cpu },
            { label: 'Marie\'s Toolset', to: '/docs/tools', icon: Wrench },
        ]
    },
    {
        title: 'API Reference',
        items: [
            { label: 'Introduction', to: '/docs/api-reference', icon: Code2 },
            { label: 'Authentication', to: '/docs/api-reference#authentication', icon: Shield },
            { label: 'Endpoints', to: '/docs/api-reference#endpoints', icon: Cpu },
        ]
    },
    {
        title: 'Support',
        items: [
            { label: 'Error Reference', to: '/docs#errors', icon: AlertTriangle },
        ]
    }
];

export function DocsSidebar() {
    return (
        <nav className="w-64 shrink-0 pr-8 hidden lg:block sticky top-24 h-[calc(100vh-8rem)] overflow-y-auto">
            <div className="space-y-6">
                {docsLinks.map((item) => {
                    if ('items' in item) {
                        return (
                            <div key={item.title} className="pt-2">
                                <h5 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4">
                                    {item.title}
                                </h5>
                                <ul className="space-y-2">
                                    {item.items.map((subItem) => (
                                        <li key={subItem.label}>
                                            <NavLink
                                                to={subItem.to}
                                                className={({ isActive }) =>
                                                    `flex items-center gap-2.5 py-1.5 text-sm font-medium transition-colors ${isActive
                                                        ? 'text-purple-400'
                                                        : 'text-gray-400 hover:text-white'
                                                    }`
                                                }
                                            >
                                                <subItem.icon className="h-4 w-4" />
                                                {subItem.label}
                                            </NavLink>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        );
                    }

                    return (
                        <NavLink
                            key={item.label}
                            to={item.to}
                            end={item.to === '/docs'}
                            className={({ isActive }) =>
                                `flex items-center gap-2.5 py-2 text-sm font-medium transition-colors ${isActive
                                    ? 'text-purple-400'
                                    : 'text-gray-400 hover:text-white'
                                }`
                            }
                        >
                            <item.icon className="h-4 w-4" />
                            {item.label}
                        </NavLink>
                    );
                })}
            </div>
        </nav>
    );
}
