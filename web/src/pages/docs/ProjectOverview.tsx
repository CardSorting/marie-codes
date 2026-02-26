import { BookOpen, Target, Compass, Sparkles, MessageSquare, Shield, Info } from 'lucide-react';

export function ProjectOverview() {
    return (
        <div className="space-y-12 pb-16">
            <header className="space-y-4">
                <div className="flex items-center gap-3 text-purple-400">
                    <BookOpen className="h-6 w-6" />
                    <span className="text-sm font-bold uppercase tracking-widest">Project Guide</span>
                </div>
                <h1 className="text-4xl font-bold text-white tracking-tight">Project Documentation</h1>
                <p className="text-gray-400 text-lg max-w-2xl leading-relaxed">
                    Welcome to the heart of MarieCoder. This garden of knowledge is designed to help you understand the philosophy,
                    architecture, and machinery behind your AI coding partner.
                </p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <section className="p-8 rounded-2xl border border-gray-800 bg-gray-900/30 backdrop-blur-sm space-y-6">
                    <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-green-500/10 border border-green-500/20">
                            <Compass className="h-5 w-5 text-green-400" />
                        </div>
                        <h2 className="text-xl font-bold text-white">Navigation Portal</h2>
                    </div>

                    <div className="space-y-4">
                        <div className="group flex items-start gap-4">
                            <div className="mt-1">
                                <Info className="h-4 w-4 text-gray-500" />
                            </div>
                            <div>
                                <h3 className="text-sm font-semibold text-white group-hover:text-purple-400 transition-colors">Setup Guide</h3>
                                <p className="text-xs text-gray-400">Prepare your environment and plant the seeds of the project.</p>
                            </div>
                        </div>

                        <div className="group flex items-start gap-4">
                            <div className="mt-1">
                                <Target className="h-4 w-4 text-gray-500" />
                            </div>
                            <div>
                                <h3 className="text-sm font-semibold text-white group-hover:text-purple-400 transition-colors">Mission & Intent</h3>
                                <p className="text-xs text-gray-400">Understanding the "Why" behind Marie's autonomous agency.</p>
                            </div>
                        </div>

                        <div className="group flex items-start gap-4">
                            <div className="mt-1">
                                <Sparkles className="h-4 w-4 text-gray-500" />
                            </div>
                            <div>
                                <h3 className="text-sm font-semibold text-white group-hover:text-purple-400 transition-colors">Rituals & Memory</h3>
                                <p className="text-xs text-gray-400">Strategic context and gratefulness rituals that ground the AI.</p>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="p-8 rounded-2xl border border-gray-800 bg-gray-900/30 backdrop-blur-sm space-y-6">
                    <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-blue-500/10 border border-blue-500/20">
                            <Shield className="h-5 w-5 text-blue-400" />
                        </div>
                        <h2 className="text-xl font-bold text-white">Core Philosophy</h2>
                    </div>

                    <blockquote className="border-l-2 border-purple-500/50 pl-4 py-1 italic">
                        <p className="text-gray-300">"Our documentation is a living thing. We prioritize Intent over Mechanism. If a document no longer sparks joy or clarity, it should be composted or bloomed into something better."</p>
                        <footer className="mt-2 text-xs text-purple-400 font-medium">— The MarieCoder Manifesto</footer>
                    </blockquote>

                    <p className="text-sm text-gray-400 leading-relaxed">
                        We believe that "A document is a gift to your future self." ✨ Every line of code and documentation
                        is treated with mindfulness and respect.
                    </p>
                </section>
            </div>

            <section className="space-y-8">
                <div className="flex items-center gap-3">
                    <MessageSquare className="h-5 w-5 text-purple-400" />
                    <h2 className="text-2xl font-bold text-white">Getting Started</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {['SETUP.md', 'CONTRIBUTING.md', 'TOOLS.md'].map((doc) => (
                        <div key={doc} className="p-6 rounded-xl border border-gray-800 bg-gray-900/50 hover:border-gray-700 transition-all group">
                            <h4 className="text-white font-mono text-sm mb-2">{doc}</h4>
                            <p className="text-xs text-gray-500 mb-4 truncate italic">Technical specification for {doc.split('.')[0].toLowerCase()}...</p>
                            <button className="text-xs font-bold text-purple-400 flex items-center gap-1 group-hover:gap-2 transition-all">
                                READ DOC <span className="text-lg leading-none">→</span>
                            </button>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}
