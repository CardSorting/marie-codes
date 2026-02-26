import { Layers, ShieldAlert, Cpu, Database, Activity } from 'lucide-react';

export function ProjectArchitecture() {
    return (
        <div className="space-y-16 pb-16">
            <header className="space-y-4">
                <div className="flex items-center gap-3 text-purple-400">
                    <Layers className="h-6 w-6" />
                    <span className="text-sm font-bold uppercase tracking-widest">Architecture</span>
                </div>
                <h1 className="text-4xl font-bold text-white tracking-tight">System Architecture</h1>
                <p className="text-gray-400 text-lg max-w-2xl leading-relaxed">
                    MarieCoder is designed with a strict emphasis on structural clarity and emotional alignment.
                    The core architectural pattern is <span className="text-white font-semibold">Joy Zoning</span>.
                </p>
            </header>

            <section className="space-y-8">
                <div className="flex items-center gap-3">
                    <Activity className="h-5 w-5 text-green-400" />
                    <h2 className="text-2xl font-bold text-white">Joy Zoning Protocol</h2>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="p-8 rounded-2xl border border-gray-800 bg-purple-500/5 backdrop-blur-sm space-y-4">
                        <div className="flex items-center justify-between">
                            <h3 className="font-bold text-white">1. Joyful (Domain)</h3>
                            <SparkleIcon />
                        </div>
                        <p className="text-xs text-purple-300 font-mono tracking-tighter">Location: src/domain/</p>
                        <p className="text-sm text-gray-400 leading-relaxed">
                            Core application logic and rituals. Must remain "Environmentally Blind"—no provider-specific dependencies.
                        </p>
                    </div>

                    <div className="p-8 rounded-2xl border border-gray-800 bg-blue-500/5 backdrop-blur-sm space-y-4">
                        <div className="flex items-center justify-between">
                            <h3 className="font-bold text-white">2. Infrastructure</h3>
                            <Cpu className="h-5 w-5 text-blue-400" />
                        </div>
                        <p className="text-xs text-blue-300 font-mono tracking-tighter">Location: src/infrastructure/</p>
                        <p className="text-sm text-gray-400 leading-relaxed">
                            Adapters and Orchestration. Implements interfaces defined by Domain using specific technologies.
                        </p>
                    </div>

                    <div className="p-8 rounded-2xl border border-gray-800 bg-gray-500/5 backdrop-blur-sm space-y-4">
                        <div className="flex items-center justify-between">
                            <h3 className="font-bold text-white">3. Plumbing</h3>
                            <Database className="h-5 w-5 text-gray-400" />
                        </div>
                        <p className="text-xs text-gray-400 font-mono tracking-tighter">Location: src/plumbing/</p>
                        <p className="text-sm text-gray-400 leading-relaxed">
                            The Mechanical Foundation. Low-level utilities for filesystems, shell execution, and parsing.
                        </p>
                    </div>
                </div>
            </section>

            <section className="p-10 rounded-3xl border border-gray-800 bg-gray-950 flex flex-col items-center text-center space-y-8">
                <div className="space-y-4">
                    <h2 className="text-2xl font-bold text-white">The Downward Flow Law</h2>
                    <p className="text-gray-400 max-w-xl mx-auto">
                        Dependencies must strictly flow in one direction: <span className="text-purple-400">Joyful</span> → <span className="text-blue-400">Infrastructure</span> → <span className="text-gray-400">Plumbing</span>.
                    </p>
                </div>

                <div className="relative w-full max-w-md py-12">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-1 bg-linear-to-r from-transparent via-purple-500 to-transparent" />
                    <div className="space-y-12">
                        <div className="px-6 py-3 rounded-full border border-purple-500/20 bg-purple-500/10 text-purple-400 font-bold">JOYFUL</div>
                        <div className="text-gray-600">↓</div>
                        <div className="px-6 py-3 rounded-full border border-blue-500/20 bg-blue-500/10 text-blue-400 font-bold">INFRASTRUCTURE</div>
                        <div className="text-gray-600">↓</div>
                        <div className="px-6 py-3 rounded-full border border-gray-800 bg-gray-900 text-gray-500 font-bold uppercase tracking-widest text-xs">Plumbing</div>
                    </div>
                </div>

                <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-medium">
                    <ShieldAlert className="h-4 w-4" />
                    Conceptual Backflow is strictly monitored and forbidden.
                </div>
            </section>
        </div>
    );
}

function SparkleIcon() {
    return (
        <svg className="h-5 w-5 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
        </svg>
    );
}
