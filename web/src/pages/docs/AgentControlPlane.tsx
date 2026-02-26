import { Cpu, Zap, Activity, GitCommit, Split } from 'lucide-react';

export function AgentControlPlane() {
    return (
        <div className="space-y-16 pb-20">
            <header className="space-y-4">
                <div className="flex items-center gap-3 text-purple-400">
                    <Cpu className="h-6 w-6" />
                    <span className="text-sm font-bold uppercase tracking-widest">Architecture Internals</span>
                </div>
                <h1 className="text-4xl font-bold text-white tracking-tight">Agent Stream Control Plane</h1>
                <p className="text-gray-400 text-lg max-w-2xl leading-relaxed">
                    The underlying machinery that handles on-demand isolated agent streams and deterministic token merging.
                </p>
            </header>

            <div className="p-8 rounded-3xl border border-gray-800 bg-gray-950 space-y-8">
                <div className="flex items-center gap-3">
                    <Split className="h-5 w-5 text-blue-400" />
                    <h2 className="text-xl font-bold text-white">Isolated Streams</h2>
                </div>
                <p className="text-sm text-gray-400 leading-relaxed">
                    Moving from shared swarm streams to isolated streams allows for per-agent token management.
                    This ensures that agent reasoning doesn't pollute the global intent unless explicitly merged.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl border border-gray-800 bg-gray-900/50">
                        <h4 className="text-white text-xs font-bold mb-2 uppercase tracking-widest">Policy Engine</h4>
                        <p className="text-[11px] text-gray-500">Computes spawn scores and admission decisions using configurable thresholds.</p>
                    </div>
                    <div className="p-4 rounded-xl border border-gray-800 bg-gray-900/50">
                        <h4 className="text-white text-xs font-bold mb-2 uppercase tracking-widest">Intent Scheduler</h4>
                        <p className="text-[11px] text-gray-500">Produces deterministic spawn plans from turn context and intent requests.</p>
                    </div>
                </div>
            </div>

            <section className="space-y-8">
                <div className="flex items-center gap-3">
                    <GitCommit className="h-5 w-5 text-purple-400" />
                    <h2 className="text-2xl font-bold text-white">The Merge Arbiter</h2>
                </div>
                <div className="flex flex-col md:flex-row gap-12 items-center">
                    <div className="flex-1 space-y-4">
                        <p className="text-gray-400 leading-relaxed">
                            The arbiter acts as a single-writer staging area. It enforces deterministic acceptance/rejection
                            ordering for agent envelopes, preventing race conditions during complex multi-agent edits.
                        </p>
                        <div className="flex items-center gap-4 text-xs font-mono">
                            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300">
                                <Activity className="h-3 w-3" />
                                Sequence ID Tracking
                            </div>
                            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300">
                                <Zap className="h-3 w-3" />
                                Pressure Shedding
                            </div>
                        </div>
                    </div>
                    <div className="w-full max-w-xs p-6 rounded-2xl border border-gray-800 bg-gray-900/30 font-mono text-[10px] space-y-2">
                        <div className="text-gray-600">// Agent Merge Queue</div>
                        <div className="text-green-500">ACCEPT stream_01 (P1)</div>
                        <div className="text-red-500">REJECT stream_02 (CONSTRUCT_ERR)</div>
                        <div className="text-purple-500">STAGING stream_03 (P2)</div>
                        <div className="animate-pulse h-1 w-full bg-purple-500/20 rounded mt-4" />
                    </div>
                </div>
            </section>
        </div>
    );
}
