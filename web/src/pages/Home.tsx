import { Link } from 'react-router-dom';
import {
    ArrowRight,
    Brain,
    ChevronRight,
    Cpu,
    Globe,
    Layers,
    Lock,
    Zap,
    Terminal,
    Sparkles,
    Command
} from 'lucide-react';

export function Home() {
    return (
        <div className="min-h-screen relative overflow-hidden selection:bg-sky-500/30">
            {/* Dynamic Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-500/10 blur-[120px] rounded-full" />
                <div className="absolute bottom-[10%] right-[-5%] w-[30%] h-[30%] bg-sky-500/10 blur-[120px] rounded-full" />
                <div className="absolute top-[20%] right-[10%] w-px h-[400px] bg-linear-to-b from-transparent via-sky-500/20 to-transparent" />
            </div>

            <div className="container mx-auto px-6 relative z-10">
                {/* HERO SECTION - The Centered Masterpiece */}
                <section className="pt-32 pb-24 text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel border-white/10 mb-8 reveal-scale stagger-1">
                        <Sparkles className="w-4 h-4 text-sky-400" />
                        <span className="text-xs font-bold text-sky-400 uppercase tracking-widest">Neural Gateway v4.0 is Live</span>
                        <ChevronRight className="w-4 h-4 text-slate-500" />
                    </div>

                    <h1 className="text-6xl md:text-8xl font-bold tracking-tight mb-8 reveal-up stagger-2">
                        The Bridge to <br />
                        <span className="text-transparent bg-clip-text bg-linear-to-r from-sky-400 via-purple-400 to-emerald-400">Sentient Intelligence</span>
                    </h1>

                    <p className="max-w-2xl mx-auto text-xl text-slate-400 mb-12 reveal-up stagger-3 leading-relaxed">
                        MarieCoder is the world's first Neural Gateway designed to synchronize sentient AI
                        directly with your production environment. 1M context, warp-speed reasoning, and total autonomy.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-6 reveal-up stagger-4">
                        <Link
                            to="/developers/api-keys"
                            className="group relative px-10 py-5 bg-sky-500 hover:bg-sky-400 text-white font-bold rounded-2xl transition-all shadow-[0_0_40px_-10px_rgba(14,165,233,0.5)] flex items-center gap-3 overflow-hidden active:scale-[0.98]"
                        >
                            <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                            Manifest My Agent <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </Link>
                        <Link
                            to="/docs"
                            className="px-10 py-5 bg-white/5 hover:bg-white/10 text-white font-bold rounded-2xl transition-all border border-white/5 flex items-center gap-3 active:scale-[0.98]"
                        >
                            <Terminal className="w-5 h-5 text-slate-500" /> View Interface Docs
                        </Link>
                    </div>
                </section>

                {/* TRUST SECTION */}
                <section className="pb-32 reveal-scale stagger-4">
                    <p className="text-center text-[10px] uppercase font-bold text-slate-600 tracking-[0.3em] mb-12">
                        Trusted by Leaders in Autonomous Infrastructure
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-12 md:gap-24 grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all duration-700">
                        <span className="text-2xl font-black italic text-white tracking-tighter">NEURAL_X</span>
                        <span className="text-2xl font-black italic text-white tracking-tighter">OORT_CLOUD</span>
                        <span className="text-2xl font-black italic text-white tracking-tighter">SILICON_VALVE</span>
                        <span className="text-2xl font-black italic text-white tracking-tighter">SYNAPSE_CORP</span>
                    </div>
                </section>

                {/* PRODUCT SPOTLIGHT - BENTO GRID */}
                <section className="pb-32">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Neural Capabilities</h2>
                        <p className="text-slate-500 max-w-xl mx-auto">Engineered for the demands of next-generation autonomous systems.</p>
                    </div>

                    <div className="bento-grid">
                        {/* LARGE FEATURE */}
                        <div className="bento-item col-span-12 md:col-span-8 group">
                            <div className="absolute top-0 right-0 p-12 opacity-5 group-hover:opacity-10 transition-opacity">
                                <Brain className="w-64 h-64 text-white" />
                            </div>
                            <div className="relative">
                                <div className="w-12 h-12 rounded-2xl bg-sky-500/10 flex items-center justify-center mb-6">
                                    <Zap className="w-6 h-6 text-sky-400" />
                                </div>
                                <h3 className="text-3xl font-bold text-white mb-4">Neural Reasoning Engine</h3>
                                <p className="text-slate-400 max-w-md text-lg leading-relaxed">
                                    Powered by Gemini 2.0 Pro, our reasoning engine processes complex codebases with
                                    human-like intuition and machine-scale velocity.
                                </p>
                            </div>
                            <div className="mt-12 glass-panel p-6 rounded-2xl border-white/5 bg-[#0a0a0f] relative overflow-hidden">
                                <div className="flex items-center gap-2 mb-4 border-b border-white/5 pb-4">
                                    <div className="w-3 h-3 rounded-full bg-rose-500" />
                                    <div className="w-3 h-3 rounded-full bg-amber-500" />
                                    <div className="w-3 h-3 rounded-full bg-emerald-500" />
                                    <span className="text-[10px] font-mono text-slate-500 ml-2">neural_terminal --link main</span>
                                </div>
                                <code className="text-sm font-mono text-sky-400 leading-relaxed block">
                                    <span className="text-slate-500">// Initiating deep scan...</span><br />
                                    scanning <span className="text-purple-400">1,048,576</span> tokens...<br />
                                    identified <span className="text-emerald-400">42</span> efficiency bottlenecks.<br />
                                    <span className="text-white">apply_neural_patches();</span>
                                </code>
                            </div>
                        </div>

                        {/* SMALL FEATURE 1 */}
                        <div className="bento-item col-span-12 md:col-span-4 group glass-panel-hover">
                            <div className="w-12 h-12 rounded-2xl bg-purple-500/10 flex items-center justify-center mb-6">
                                <Layers className="w-6 h-6 text-purple-400" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">1M Context Link</h3>
                            <p className="text-slate-400 leading-relaxed">
                                Sync your entire documentation, codebase, and state in a single handshake.
                            </p>
                        </div>

                        {/* SMALL FEATURE 2 */}
                        <div className="bento-item col-span-12 md:col-span-4 group glass-panel-hover">
                            <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center mb-6">
                                <Lock className="w-6 h-6 text-emerald-400" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">Neural Link Isolation</h3>
                            <p className="text-slate-400 leading-relaxed">
                                Zero-trust architecture ensuring your sensitive logic never leaves your gateway.
                            </p>
                        </div>

                        {/* MEDIUM FEATURE */}
                        <div className="bento-item col-span-12 md:col-span-8 group glass-panel-hover">
                            <div className="flex flex-col md:flex-row gap-8 items-center">
                                <div className="flex-1">
                                    <div className="w-12 h-12 rounded-2xl bg-sky-500/10 flex items-center justify-center mb-6">
                                        <Globe className="w-6 h-6 text-sky-400" />
                                    </div>
                                    <h3 className="text-2xl font-bold text-white mb-3">Universal Interface</h3>
                                    <p className="text-slate-400 leading-relaxed">
                                        A world-class API compliant with universal OpenAI standards. Plug into any existing toolchain
                                        instantly with our Neural Proxy.
                                    </p>
                                </div>
                                <div className="w-full md:w-48 h-48 rounded-3xl bg-linear-to-br from-white/5 to-transparent border border-white/5 flex items-center justify-center p-8 backdrop-blur-3xl shadow-2xl relative overflow-hidden group-hover:scale-105 transition-transform">
                                    <Cpu className="w-16 h-16 text-white opacity-20" />
                                    <Command className="absolute w-8 h-8 text-sky-400" />
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* FINAL CALL TO ACTION */}
                <section className="pb-32 text-center">
                    <div className="glass-panel p-20 rounded-[3rem] border-white/10 relative overflow-hidden">
                        <div className="absolute inset-0 bg-sky-500/5 blur-[100px] pointer-events-none" />
                        <div className="relative">
                            <h2 className="text-4xl md:text-6xl font-bold text-white mb-8 tracking-tight">
                                Ready to manifests your <br />
                                <span className="text-transparent bg-clip-text bg-linear-to-r from-sky-400 via-purple-400 to-emerald-400">Sentient Workforce?</span>
                            </h2>
                            <p className="text-slate-400 max-w-xl mx-auto mb-12 text-lg">
                                Join the elite entities already operating at the edge of neural intelligence.
                                Start your first synchronization in 60 seconds.
                            </p>
                            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                                <Link
                                    to="/pricing"
                                    className="px-10 py-5 bg-white text-black font-bold rounded-2xl hover:bg-slate-200 transition-all active:scale-95 flex items-center gap-2"
                                >
                                    Get Started Free <ArrowRight className="w-4 h-4" />
                                </Link>
                                <Link
                                    to="/docs"
                                    className="px-10 py-5 bg-white/5 hover:bg-white/10 text-white font-bold rounded-2xl transition-all border border-white/5 active:scale-95"
                                >
                                    Contact Sales
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>
            </div>

            {/* Footer Branding Overlay */}
            <div className="fixed bottom-8 left-1/2 -translate-x-1/2 px-6 py-3 glass-panel rounded-full border-white/10 pointer-events-none opacity-0 md:opacity-100 reveal-scale stagger-4">
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.4em]">MarieCoder // Sentient Mind Collective</p>
            </div>
        </div>
    );
}