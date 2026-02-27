import { Link } from 'react-router-dom';
import { Github, Twitter, Linkedin, Mail, ArrowUpRight, Brain } from 'lucide-react';

const footerLinks = {
    product: [
        { label: 'Models', to: '/models' },
        { label: 'API Keys', to: '/developers/api-keys' },
        { label: 'Documentation', to: '/docs' },
        { label: 'Usage', to: '/developers/usage' },
    ],
    resources: [
        { label: 'API Reference', to: '/docs/api-reference' },
        { label: 'SDKs', to: '/docs/sdks' },
        { label: 'Pricing', to: '/pricing' },
        { label: 'Support', to: '/support' },
    ],
    company: [
        { label: 'About', to: '/company/about' },
        { label: 'Blog', to: '/blog' },
        { label: 'Careers', to: '/company/careers' },
        { label: 'Contact', to: '/company/contact' },
    ],
    legal: [
        { label: 'Privacy Policy', to: '/legal/privacy-policy' },
        { label: 'Terms of Service', to: '/legal/terms-of-service' },
        { label: 'Cookie Policy', to: '/legal/cookie-policy' },
    ],
};

const socialLinks = [
    { icon: Github, href: 'https://github.com', label: 'GitHub' },
    { icon: Twitter, href: 'https://twitter.com', label: 'Twitter' },
    { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
    { icon: Mail, href: 'mailto:hello@mariecoder.com', label: 'Email' },
];

export function Footer() {
    return (
        <footer className="border-t border-gray-800 bg-gray-950 px-8 py-12">
            <div className="mx-auto max-w-6xl">
                <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-5">
                    {/* Brand Section */}
                    <div className="lg:col-span-2">
                        <Link to="/" className="flex items-center gap-3 mb-6">
                            <div className="p-1.5 rounded-lg bg-sky-500/10 ring-1 ring-sky-500/20">
                                <Brain className="h-6 w-6 text-sky-400" />
                            </div>
                            <span className="text-2xl font-bold text-white tracking-tight">MarieCoder</span>
                        </Link>
                        <p className="text-slate-400 text-sm max-w-xs mb-8 leading-relaxed">
                            The Neural Gateway between Vertex AI and the world.
                            Synchronize your terminal with sentient intelligence.
                        </p>
                        <div className="flex gap-4">
                            {socialLinks.map((social) => (
                                <a
                                    key={social.label}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="rounded-lg border border-gray-800 p-2 text-gray-400 hover:border-purple-500/50 hover:bg-purple-500/10 hover:text-purple-400 transition-all duration-300"
                                    aria-label={social.label}
                                >
                                    <social.icon className="h-5 w-5" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Links Grid */}
                    <div>
                        <h3 className="text-white font-semibold mb-6 text-sm uppercase tracking-wider">Product</h3>
                        <ul className="space-y-4">
                            {footerLinks.product.map((link) => (
                                <li key={link.label}>
                                    <Link to={link.to} className="text-gray-400 text-sm hover:text-white transition-colors flex items-center group">
                                        {link.label}
                                        <ArrowUpRight className="h-3 w-3 ml-1 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all" />
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-white font-semibold mb-6 text-sm uppercase tracking-wider">Resources</h3>
                        <ul className="space-y-4">
                            {footerLinks.resources.map((link) => (
                                <li key={link.label}>
                                    <Link to={link.to} className="text-gray-400 text-sm hover:text-white transition-colors flex items-center group">
                                        {link.label}
                                        <ArrowUpRight className="h-3 w-3 ml-1 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all" />
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-white font-semibold mb-6 text-sm uppercase tracking-wider">Legal</h3>
                        <ul className="space-y-4">
                            {footerLinks.legal.map((link) => (
                                <li key={link.label}>
                                    <Link to={link.to} className="text-gray-400 text-sm hover:text-white transition-colors flex items-center group">
                                        {link.label}
                                        <ArrowUpRight className="h-3 w-3 ml-1 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all" />
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className="mt-16 pt-8 border-t border-gray-900 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-gray-500 text-xs">
                        © {new Date().getFullYear()} MarieCoder. All rights reserved.
                    </p>
                    <div className="flex items-center gap-6">
                        <span className="text-gray-600 text-[10px] uppercase tracking-[0.2em]">
                            Powered by Google Vertex AI
                        </span>
                        <div className="flex gap-4">
                            <span className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse" />
                            <span className="text-gray-400 text-xs font-medium">All systems operational</span>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
