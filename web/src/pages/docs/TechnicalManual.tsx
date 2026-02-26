import { ShieldCheck, RefreshCw, Sparkles, ClipboardCheck, ScrollText } from 'lucide-react';

export function TechnicalManual() {
    return (
        <div className="space-y-20 pb-20">
            <header className="space-y-4">
                <div className="flex items-center gap-3 text-purple-400">
                    <ScrollText className="h-6 w-6" />
                    <span className="text-sm font-bold uppercase tracking-widest">Technical Manual</span>
                </div>
                <h1 className="text-4xl font-bold text-white tracking-tight">Protocols & SOPs</h1>
                <p className="text-gray-400 text-lg max-w-2xl leading-relaxed">
                    Standard Operating Procedures for maintaining codebase health and agent sanity.
                </p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <section className="space-y-6">
                    <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-green-500/10 border border-green-500/20">
                            <Sparkles className="h-5 w-5 text-green-400" />
                        </div>
                        <h2 className="text-xl font-bold text-white">Rituals & Memory</h2>
                    </div>
                    <p className="text-sm text-gray-400 leading-relaxed">
                        Marie uses **Strategic Memory Anchors** to persist context between sessions. Every complex task begins with a
                        Mandatory Strategic Planning ritual to align intent.
                    </p>
                    <ul className="space-y-3">
                        {['Intent Alignment', 'Blackboard Interaction', 'Gratefulness Cycle'].map(item => (
                            <li key={item} className="flex items-center gap-2 text-xs text-gray-500">
                                <div className="h-1 w-1 rounded-full bg-green-500" />
                                {item}
                            </li>
                        ))}
                    </ul>
                </section>

                <section className="space-y-6">
                    <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-red-500/10 border border-red-500/20">
                            <RefreshCw className="h-5 w-5 text-red-400" />
                        </div>
                        <h2 className="text-xl font-bold text-white">Recovery Strategies</h2>
                    </div>
                    <p className="text-sm text-gray-400 leading-relaxed">
                        When things don't spark joy (errors, context loss), Marie employs **Sovereign Recovery**.
                        This involves reflecting on the failure state and reverting to the last known "Joyous" state.
                    </p>
                    <div className="p-4 rounded-xl border border-red-500/10 bg-red-500/5 text-red-400/80 text-xs">
                        Warning: Aggressive recovery may trigger a total context scrub to clear hallucinated dependencies.
                    </div>
                </section>

                <section className="space-y-6">
                    <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-blue-500/10 border border-blue-500/20">
                            <ClipboardCheck className="h-5 w-5 text-blue-400" />
                        </div>
                        <h2 className="text-xl font-bold text-white">Tidying Guide</h2>
                    </div>
                    <p className="text-sm text-gray-400 leading-relaxed">
                        Based on the KonMari method, the Tidying Checklist ensures that every file in the project has a purpose.
                        Files that no longer serve the architecture are "Composted" with gratitude.
                    </p>
                    <div className="flex flex-wrap gap-2">
                        {['Pruning', 'Refactoring', 'Consolidation'].map(tag => (
                            <span key={tag} className="px-2 py-1 rounded-md bg-gray-800 text-[10px] text-gray-400 uppercase font-bold tracking-widest">{tag}</span>
                        ))}
                    </div>
                </section>

                <section className="space-y-6">
                    <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-purple-500/10 border border-purple-500/20">
                            <ShieldCheck className="h-5 w-5 text-purple-400" />
                        </div>
                        <h2 className="text-xl font-bold text-white">KonMari Standards</h2>
                    </div>
                    <p className="text-sm text-gray-400 leading-relaxed">
                        Naming, structure, and intent are the three pillars of our quality standard.
                        We don't just write code; we cultivate a garden of intentionality.
                    </p>
                    <blockquote className="p-4 rounded-xl border border-gray-800 bg-gray-900/50 italic text-xs text-gray-400 leading-relaxed">
                        "Does this function spark joy for the future debugger?"
                    </blockquote>
                </section>
            </div>
        </div>
    );
}
