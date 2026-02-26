import { Trash2, ShieldCheck, Zap, Ghost, Terminal, Command, Settings } from 'lucide-react';

export function KnowledgeBase() {
    return (
        <div className="mx-auto max-w-6xl px-8 py-20 space-y-20">
            <header className="text-center space-y-6">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-sm font-medium">
                    <SparkleIcon className="h-4 w-4" />
                    Knowledge Base
                </div>
                <h1 className="text-5xl md:text-6xl font-black text-white tracking-tighter italic">
                    THE COMPLETE GUIDE <br /> TO MINDFUL CODING
                </h1>
                <p className="text-gray-400 text-xl max-w-2xl mx-auto">
                    Marie is more than an extension. She is an AI Quality Guardrail that enforces structural sanity while you build at lightspeed.
                </p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <FeatureCard
                    icon={<Trash2 className="h-6 w-6 text-red-400" />}
                    title="The Hazard"
                    description="Context loss, hallucinated dependencies, and spaghetti code introduced by unchecked AI completion."
                    color="bg-red-500/5"
                />
                <FeatureCard
                    icon={<ShieldCheck className="h-6 w-6 text-green-400" />}
                    title="The Guardrail"
                    description="Enforced Joy Zoning protocols and architectural audits that protect the long-term health of your project."
                    color="bg-green-500/5"
                />
                <FeatureCard
                    icon={<Zap className="h-6 w-6 text-yellow-400" />}
                    title="The Result"
                    description="Maximum velocity without breaking changes. Code that sparks joy and remains clean forever."
                    color="bg-yellow-500/5"
                />
            </div>

            <section className="py-20 border-y border-gray-900 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <div className="space-y-8">
                    <div className="space-y-4">
                        <h2 className="text-4xl font-bold text-white tracking-tight">The Workflow Loop</h2>
                        <p className="text-gray-400 leading-relaxed text-lg">
                            From the moment you express intent to the second it's committed to disk, Marie maintains a continuous loop of reflection and action.
                        </p>
                    </div>

                    <div className="space-y-6">
                        <Step number="1" title="Intent" description='"Add a dark mode toggle to the header." — You speak the dream.' />
                        <Step number="2" title="Plan" description='Marie reads the file, checks the zoning, and proposes a mindful diff.' />
                        <Step number="3" title="Act" description='She executes the code, runs the linter, and commits the joy.' />
                    </div>
                </div>

                <div className="bg-gray-950 rounded-3xl p-10 border border-gray-800 shadow-2xl space-y-8 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-8 text-gray-900 group-hover:text-purple-900/20 transition-colors">
                        <Ghost className="h-64 w-64" />
                    </div>
                    <div className="relative z-10 space-y-6">
                        <div className="flex items-center gap-3">
                            <div className="p-2 rounded-lg bg-purple-500/10">
                                <Ghost className="h-5 w-5 text-purple-400" />
                            </div>
                            <h3 className="text-xl font-bold text-white">Ghost Service</h3>
                        </div>
                        <p className="text-gray-400">
                            Marie intercepts tool deltas and renders them in the editor as <span className="italic text-purple-300">italicized previews</span> before they are committed.
                            You see the future before it happens.
                        </p>
                        <ul className="space-y-3">
                            {['Real-time Previews', 'Tool Delta Interception', 'Sovereign Recovery'].map(item => (
                                <li key={item} className="flex items-center gap-2 text-sm text-gray-500">
                                    <div className="h-1 w-1 rounded-full bg-purple-500" />
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            <section className="space-y-12">
                <div className="text-center space-y-4">
                    <h2 className="text-3xl font-bold text-white tracking-tight">Machinery & CLI</h2>
                    <p className="text-gray-400 max-w-xl mx-auto">
                        Control Marie directly through the command line or VS Code integrated terminal for advanced orchestration.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <div className="p-6 rounded-2xl border border-gray-800 bg-gray-900/20 space-y-4">
                        <Terminal className="h-5 w-5 text-purple-400" />
                        <h4 className="font-bold text-white">Execution Commands</h4>
                        <code className="block p-3 rounded bg-black text-xs text-green-400 font-mono">
                            npm run watch
                        </code>
                        <p className="text-[11px] text-gray-500 italic">Compiles the extension and watches for changes.</p>
                    </div>

                    <div className="p-6 rounded-2xl border border-gray-800 bg-gray-900/20 space-y-4">
                        <Command className="h-5 w-5 text-blue-400" />
                        <h4 className="font-bold text-white">Environment Setup</h4>
                        <code className="block p-3 rounded bg-black text-xs text-blue-400 font-mono">
                            npm run build-webview
                        </code>
                        <p className="text-[11px] text-gray-500 italic">Builds the React-based webview for the extension.</p>
                    </div>

                    <div className="p-6 rounded-2xl border border-gray-800 bg-gray-900/20 space-y-4">
                        <Settings className="h-5 w-5 text-gray-400" />
                        <h4 className="font-bold text-white">Governance Audit</h4>
                        <code className="block p-3 rounded bg-black text-xs text-gray-400 font-mono">
                            audit_architectural_integrity
                        </code>
                        <p className="text-[11px] text-gray-500 italic">Scans for "Zone Leaks" and conceptual backflow.</p>
                    </div>
                </div>
            </section>
        </div>
    );
}

function FeatureCard({ icon, title, description, color }: any) {
    return (
        <div className={`p-8 rounded-3xl border border-gray-800 ${color} space-y-4 hover:border-gray-700 transition-colors`}>
            {icon}
            <h3 className="text-xl font-bold text-white">{title}</h3>
            <p className="text-sm text-gray-400 leading-relaxed">{description}</p>
        </div>
    );
}

function Step({ number, title, description }: any) {
    return (
        <div className="flex gap-4">
            <div className="shrink-0 h-10 w-10 rounded-full border border-purple-500/20 bg-purple-500/10 flex items-center justify-center text-purple-400 font-bold text-sm">
                {number}
            </div>
            <div className="space-y-1">
                <h4 className="font-bold text-white">{title}</h4>
                <p className="text-sm text-gray-500">{description}</p>
            </div>
        </div>
    );
}

function SparkleIcon({ className }: any) {
    return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
        </svg>
    );
}
