import { Link } from 'react-router-dom';
import {
    ArrowRight,
    Brain,
    Cpu,
    Globe,
    Layers,
    Lock,
    Zap,
    Terminal,
    Command
} from 'lucide-react';

const GlitchText = ({ final }: { final: string }) => {
    return <span>{final}</span>;
};

export function Home() {
    return (
        <div className="min-h-screen relative overflow-hidden selection:bg-sky-500/30 drafting-lines perspective-[1000px]">
            {/* Holographic Lens Flares (Static Phase 10) */}
            <div className="fixed inset-0 pointer-events-none z-150 opacity-10">
                <div className="absolute top-1/4 -left-1/4 w-[150%] h-1 bg-linear-to-r from-transparent via-sky-400/20 to-transparent rotate-12 blur-xl" />
                <div className="absolute top-3/4 -left-1/4 w-[150%] h-1 bg-linear-to-r from-transparent via-purple-400/10 to-transparent -rotate-12 blur-xl" />
            </div>

            {/* High-End Design Overlays */}
            <div className="noise-overlay" />

            {/* Blueprint Markers */}
            <div className="fixed inset-0 pointer-events-none z-50">
                <span className="blueprint-marker top-8 left-8">COORD: 00.12X / 44.90Y</span>
                <span className="blueprint-marker top-8 right-8 text-sky-500 font-black">DEPTH: STABLE</span>
                <span className="blueprint-marker bottom-8 left-8 tracking-[0.3em]">REF_ID: MC_SNTNT_04</span>
                <span className="blueprint-marker bottom-8 right-8">SCALE: 1:1_SENTIENCE</span>
            </div>

            {/* Structural Vertical Line */}
            <div className="absolute left-[10%] top-0 w-px h-full bg-white/5 pointer-events-none" />

            {/* Neural Cinema Layer (Phase 9) */}
            <div className="cinematic-letterbox" />
            <div className="cinematic-letterbox-bottom" />

            <div className="absolute right-[10%] top-0 w-px h-full bg-white/5 pointer-events-none" />

            {/* Dynamic Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-500/10 blur-[120px] rounded-full" />
                <div className="absolute bottom-[10%] right-[-5%] w-[30%] h-[30%] bg-sky-500/10 blur-[120px] rounded-full" />
                <div className="absolute top-[20%] right-[10%] w-px h-[400px] bg-linear-to-b from-transparent via-sky-500/20 to-transparent" />
            </div>

            <div className="container mx-auto px-6 relative z-10">
                {/* HERO SECTION - The Centered Masterpiece */}
                <section className="pt-32 pb-24 text-center relative">
                    <div className="masking-tape mb-8 reveal-scale stagger-1 origin-center">
                        Gemini 3 Integration is Live // v4.0.0
                    </div>

                    <h1 className="text-6xl md:text-8xl font-black tracking-designed mb-8 reveal-up stagger-2 leading-[0.95]">
                        <GlitchText final="The High-Performance" /> <br />
                        <span className="text-transparent bg-clip-text bg-linear-to-r from-sky-400 via-purple-400 to-emerald-400">
                            <GlitchText final="AI Backend for Developers" />
                        </span>
                    </h1>

                    <p className="max-w-2xl mx-auto text-xl text-slate-400 mb-12 reveal-up stagger-3 leading-relaxed font-medium">
                        MarieCoder provides an <span className="serif-highlight text-white">OpenAI-Compatible API</span> with native Gemini 3 Flash and Pro support. 1M token context, high-speed reasoning, and effortless integration.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-6 reveal-up stagger-4 relative">
                        <Link
                            to="/developers/api-keys"
                            className="group relative px-10 py-5 bg-sky-500 hover:bg-sky-400 text-white font-bold rounded-2xl transition-all shadow-[0_0_40px_-10px_rgba(14,165,233,0.5)] flex items-center gap-3 overflow-hidden active:scale-[0.98] energy-cta"
                        >
                            Get Started Free <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </Link>

                        {/* Hand-Drawn Stylized Highlight */}
                        <svg className="absolute -bottom-12 left-1/2 -translate-x-1/2 w-48 h-12 text-sky-500/30 pointer-events-none" viewBox="0 0 200 40" fill="none">
                            <path d="M5 35 C 50 10, 150 10, 195 35" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                        </svg>

                        <Link
                            to="/docs"
                            className="px-10 py-5 bg-white/5 hover:bg-white/10 text-white font-bold rounded-2xl transition-all border border-white/5 flex items-center gap-3 active:scale-[0.98]"
                        >
                            <Terminal className="w-5 h-5 text-slate-500" /> View Interface Docs
                        </Link>
                    </div>
                </section>

                {/* THE SENTIENT AUDIT - Visual Demo (Phase 9) */}
                <section className="py-32 relative overflow-hidden">
                    <div className="max-w-6xl mx-auto glass-panel p-2 rounded-[3rem] border-white/5 bg-white/2 relative overflow-hidden neural-glow">
                        <div className="absolute inset-0 bg-linear-to-br from-sky-500/5 via-transparent to-purple-500/5" />

                        <div className="p-12 md:p-24 flex flex-col md:flex-row items-center gap-16 relative">
                            <div className="w-full md:w-1/2">
                                <span className="text-[10px] font-bold text-sky-500 tracking-tight-caps mb-4 block">SYS // PERFORMANCE_METRICS</span>
                                <h3 className="text-4xl md:text-5xl font-black text-white mb-8 tracking-designed">Built for <br />Scale & Reliability.</h3>
                                <p className="text-slate-400 text-lg leading-relaxed mb-8">
                                    Our <span className="text-white">Gemini 3 Pipeline</span> handles complex, high-token requests with industry-leading speed,
                                    ensuring your AI-driven applications remain performant under heavy load.
                                </p>
                                <div className="space-y-4">
                                    <div className="flex items-center gap-4 text-xs font-mono text-slate-500">
                                        <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
                                        SYSTEM_STATUS: OPERATIONAL
                                    </div>
                                    <div className="flex items-center gap-4 text-xs font-mono text-slate-500">
                                        <div className="w-2 h-2 rounded-full bg-sky-500 shadow-[0_0_10px_rgba(14,165,233,0.5)]" />
                                        API_LATENCY: 420MS_P99
                                    </div>
                                </div>
                            </div>

                            <div className="w-full md:w-1/2 aspect-square relative border-white/10 rounded-2xl overflow-hidden bg-black/40 group">
                                <img
                                    src="/neural_audit.png"
                                    alt="Sentient Audit Visualization"
                                    className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity duration-1000"
                                />
                                <div className="absolute inset-0 drafting-lines opacity-30" />
                                <div className="absolute inset-0 bg-linear-to-t from-black via-transparent to-transparent opacity-60" />

                                {/* Simulated Audit Feed Overlay */}
                                <div className="absolute bottom-6 left-6 right-6 p-4 glass-panel border-white/5 bg-black/60 rounded-xl backdrop-blur-md">
                                    <div className="flex items-center gap-2 mb-2">
                                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                                        <span className="text-[8px] font-bold text-slate-500 font-mono tracking-widest uppercase">Live Audit Feed</span>
                                    </div>
                                    <code className="text-[10px] font-mono text-sky-400/80 leading-tight space-y-1 block">
                                        <div className="flex justify-between">
                                            <span>{">"} processing_request...</span>
                                            <span className="text-slate-500">200_OK</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span>{">"} analyzing_1M_context...</span>
                                            <span className="text-white">STABLE</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span>{">"} streaming_response...</span>
                                            <span className="text-emerald-400">ACTIVE</span>
                                        </div>
                                    </code>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="py-40 relative">
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-px h-[80%] bg-linear-to-b from-transparent via-white/10 to-transparent" />
                    <div className="max-w-4xl mx-auto pl-12">
                        <span className="text-[10px] font-bold text-sky-500 tracking-tight-caps mb-8 block">01 // THE INFRASTRUCTURE</span>
                        <h2 className="text-5xl md:text-7xl font-black text-white mb-12 tracking-designed leading-[0.95]">
                            <GlitchText final="Infrastructure" /> built for <br />
                            <span className="serif-highlight">Enterprise Scale</span>.
                        </h2>
                        <div className="grid md:grid-cols-2 gap-12">
                            <p className="text-slate-400 text-lg leading-relaxed font-medium">
                                We believe the future of AI isn't built on experimental wrappers. It's built on
                                <span className="text-white"> robust infrastructure</span>. MarieCoder provides a professional-grade gateway
                                powered by Vertex AI, engineered for reliability and data privacy.
                            </p>
                            <p className="text-slate-500 text-lg leading-relaxed italic">
                                "Our mission is to bridge the gap between advanced models and production workflows,
                                providing developers with the tools they need to build secure, scalable AI features."
                            </p>
                        </div>
                    </div>
                </section>

                {/* TRUST SECTION */}
                <section className="pb-32 reveal-scale stagger-4 relative">
                    {/* Hand-Drawn Arrow Annotation */}
                    <svg className="absolute -top-16 right-[20%] w-24 h-24 text-sky-500/20 pointer-events-none" viewBox="0 0 100 100">
                        <path d="M10 10 Q 50 10, 80 80 M 70 60 L 80 80 L 60 75" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                        <text x="0" y="5" className="text-[6px] fill-current font-mono">LINK_V_TRANS</text>
                    </svg>

                    <p className="text-center text-[10px] font-bold text-slate-600 tracking-tight-caps mb-12">
                        Trusted by Engineering Teams Worldwide
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-12 md:gap-24 grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all duration-700">
                        <span className="text-2xl font-black italic text-white tracking-designed">NEURAL_X</span>
                        <span className="text-2xl font-black italic text-white tracking-designed">OORT_CLOUD</span>
                        <span className="text-2xl font-black italic text-white tracking-designed">SILICON_VALVE</span>
                        <span className="text-2xl font-black italic text-white tracking-designed">SYNAPSE_CORP</span>
                    </div>
                </section>

                {/* PRODUCT SPOTLIGHT - BENTO GRID */}
                <section className="pb-32 relative">
                    {/* Organic Ink Circle around Reasoning Module (Static) */}
                    <div className="absolute top-[20%] left-[-5%] w-[40%] h-[40%] pointer-events-none opacity-20">
                        <svg className="w-full h-full text-purple-500/10" viewBox="0 0 400 400">
                            <path d="M50 200 C 50 100, 350 100, 350 200 C 350 300, 50 300, 50 200" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="10 5" />
                        </svg>
                    </div>

                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-5xl font-black text-white mb-6 tracking-designed">Platform Capabilities</h2>
                        <p className="text-slate-500 max-w-xl mx-auto font-medium">Technical features designed for high-performance AI integration.</p>
                    </div>

                    <div className="bento-grid">
                        {/* LARGE FEATURE */}
                        <div className="bento-item grid-break-hover col-span-12 md:col-span-8 group">
                            <span className="blueprint-marker top-4 right-4 opacity-20 group-hover:opacity-40">MTRX_v1.0</span>
                            <div className="absolute top-0 right-0 p-12 opacity-5">
                                <Brain className="w-64 h-64 text-white" />
                            </div>
                            <div className="relative">
                                <div className="w-12 h-12 rounded-2xl bg-sky-500/10 flex items-center justify-center mb-6 ring-1 ring-sky-500/20">
                                    <Zap className="w-6 h-6 text-sky-400" />
                                </div>
                                <h3 className="text-3xl font-bold text-white mb-4 tracking-designed">Gemini 3 Pro Integration</h3>
                                <p className="text-slate-400 max-w-md text-lg leading-relaxed font-medium">
                                    Access the full power of <span className="text-white">Gemini 3 Pro</span> models through a simplified interface,
                                    combining advanced reasoning with high-velocity inference performance.
                                </p>
                            </div>
                            <div className="mt-12 glass-panel p-6 rounded-2xl border-white/5 bg-[#0a0a0f] relative overflow-hidden group-hover:border-white/10 transition-colors">
                                <div className="flex items-center gap-2 mb-4 border-b border-white/5 pb-4">
                                    <div className="w-2 h-2 rounded-full bg-rose-500/50" />
                                    <div className="w-2 h-2 rounded-full bg-amber-500/50" />
                                    <div className="w-2 h-2 rounded-full bg-emerald-500/50" />
                                    <span className="text-[10px] font-bold text-slate-500 ml-2 tracking-tight-caps italic opacity-50">neural_terminal --link main</span>
                                </div>
                                <code className="text-sm font-mono text-sky-400 leading-relaxed block">
                                    <span className="text-slate-500">// Processing API request...</span><br />
                                    model: <span className="text-purple-400">gemini-3-pro</span><br />
                                    context_tokens: <span className="text-emerald-400">1,048,576</span><br />
                                    <span className="text-white">status: success;</span>
                                </code>
                            </div>
                        </div>

                        {/* SMALL FEATURE 1 */}
                        <div className="bento-item col-span-12 md:col-span-4 group grid-break-hover">
                            <span className="blueprint-marker top-4 right-4 opacity-20">LINK_01</span>
                            <div className="w-12 h-12 rounded-2xl bg-purple-500/10 flex items-center justify-center mb-6 ring-1 ring-purple-500/20">
                                <Layers className="w-6 h-6 text-purple-400" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3 tracking-designed">1M Context Window</h3>
                            <p className="text-slate-400 leading-relaxed font-medium">
                                Process massive datasets and entire codebases in a single request with Gemini 3 Pro.
                            </p>
                        </div>

                        {/* SMALL FEATURE 2 */}
                        <div className="bento-item col-span-12 md:col-span-4 group grid-break-hover">
                            <span className="blueprint-marker top-4 right-4 opacity-20">SEC_04</span>
                            <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center mb-6 ring-1 ring-emerald-500/20">
                                <Lock className="w-6 h-6 text-emerald-400" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3 tracking-designed">Enterprise Privacy</h3>
                            <p className="text-slate-400 leading-relaxed font-medium">
                                Secure architecture backed by Google Vertex AI ensures your data remains your own.
                            </p>
                        </div>

                        {/* MEDIUM FEATURE */}
                        <div className="bento-item col-span-12 md:col-span-8 group grid-break-hover">
                            <span className="blueprint-marker top-4 right-4 opacity-20">UNIV_API</span>
                            <div className="flex flex-col md:flex-row gap-8 items-center">
                                <div className="flex-1">
                                    <div className="w-12 h-12 rounded-2xl bg-sky-500/10 flex items-center justify-center mb-6 ring-1 ring-sky-500/20">
                                        <Globe className="w-6 h-6 text-sky-400" />
                                    </div>
                                    <h3 className="text-2xl font-bold text-white mb-3 tracking-designed">OpenAI-Compatible</h3>
                                    <p className="text-slate-400 leading-relaxed font-medium">
                                        Drop-in replacement for OpenAI or OpenRouter. Integrate your existing tools
                                        and libraries instantly through our API.
                                    </p>
                                </div>
                                <div className="w-full md:w-48 h-48 rounded-3xl bg-linear-to-br from-white/5 to-transparent border border-white/5 flex items-center justify-center p-8 backdrop-blur-3xl shadow-2xl relative overflow-hidden">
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
                            <h2 className="text-4xl md:text-6xl font-black text-white mb-8 tracking-designed leading-[0.95]">
                                Ready to build with <br />
                                <span className="text-transparent bg-clip-text bg-linear-to-r from-sky-400 via-purple-400 to-emerald-400">MarieCoder?</span>
                            </h2>
                            <p className="text-slate-400 max-w-xl mx-auto mb-12 text-lg font-medium leading-relaxed">
                                Join the engineering teams building the next generation of AI applications.
                                Get your API key and start project integration in 60 seconds.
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

                {/* SENTIENT SIGNATURE */}
                <section className="pb-40 text-center opacity-30 invert">
                    <svg className="w-64 h-24 mx-auto text-white pointer-events-none" viewBox="0 0 400 150" fill="none">
                        <path d="M50 80 Q 80 50, 120 75 T 180 80 T 250 60 T 350 90" stroke="white" strokeWidth="2" strokeLinecap="round" />
                        <path d="M100 40 L 105 110 M 150 40 L 145 110" stroke="white" strokeWidth="1" strokeDasharray="5 5" className="opacity-50" />
                        <text x="180" y="130" className="text-[10px] fill-white font-serif italic tracking-widest opacity-50">Marie Coder // Master Artisan</text>
                    </svg>
                </section>
            </div>

            {/* Footer Branding Overlay */}
            <div className="fixed bottom-8 left-1/2 -translate-x-1/2 px-6 py-3 glass-panel rounded-full border-white/10 pointer-events-none opacity-0 md:opacity-100 reveal-scale stagger-4 flex items-center gap-4">
                <p className="text-[10px] font-bold text-slate-500 tracking-tight-caps italic">MarieCoder // Built for Scale</p>
                <div className="w-px h-4 bg-white/10" />
                <span className="serif-highlight text-[12px] text-white opacity-80">MarieCoder.</span>
            </div>
        </div>
    );
}