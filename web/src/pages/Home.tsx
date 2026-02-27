import { Link } from 'react-router-dom';
import { Zap, Box, ArrowRight, Sparkles, Brain, Shield, Command } from 'lucide-react';

export function Home() {
    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <div className="relative overflow-hidden border-b border-white/5 bg-[#050508]">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-20%,hsla(260,90%,60%,0.15),transparent_70%)]" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_0%_0%,hsla(195,90%,50%,0.05),transparent_50%)]" />

                <div className="relative mx-auto max-w-6xl px-8 py-32">
                    <div className="flex items-center gap-2 text-sky-400 mb-8 animate-fade-in">
                        <div className="p-1 px-3 rounded-full bg-sky-500/10 border border-sky-500/20 flex items-center gap-2">
                            <Sparkles className="h-3.5 w-3.5" />
                            <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Neural Engine v3.1 Online</span>
                        </div>
                    </div>

                    <h1 className="text-6xl md:text-7xl font-bold text-white mb-8 leading-[1.1] tracking-tight">
                        A Sentient Mind<br />
                        <span className="text-transparent bg-clip-text bg-linear-to-r from-purple-400 via-sky-400 to-emerald-400">
                            For Your Terminal.
                        </span>
                    </h1>

                    <p className="text-xl text-slate-400 max-w-2xl mb-12 leading-relaxed">
                        MarieCoder is an advanced, OpenRouter-compatible AI gateway that bridges your developer workflow with Google&apos;s most powerful Gemini models.
                    </p>

                    <div className="flex flex-wrap items-center gap-6">
                        <Link
                            to="/developers/api-keys"
                            className="group relative inline-flex items-center gap-2 rounded-xl bg-sky-500 px-8 py-4 text-sm font-bold text-white hover:bg-sky-400 transition-all shadow-[0_0_20px_-5px_rgba(14,165,233,0.5)] active:scale-[0.98]"
                        >
                            <Brain className="h-4 w-4" />
                            Ignite Neural Link
                        </Link>
                        <Link
                            to="/docs"
                            className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-8 py-4 text-sm font-bold text-slate-300 hover:bg-white/10 transition-all backdrop-blur-sm"
                        >
                            <Command className="h-4 w-4" />
                            Interface Docs
                        </Link>
                    </div>
                </div>
            </div>

            {/* Core Capabilities */}
            <div className="mx-auto max-w-6xl px-8 py-24">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-16 gap-4">
                    <div>
                        <h2 className="text-3xl font-bold text-white mb-2 tracking-tight">Core Capabilities</h2>
                        <p className="text-slate-500">Designed for agentic autonomy and high-precision code synthesis.</p>
                    </div>
                    <Link to="/models" className="text-sky-400 hover:text-sky-300 text-sm font-bold flex items-center gap-2 group">
                        View Model Spec <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div className="glass-panel neural-glow p-8 rounded-2xl group hover:border-purple-500/30 transition-colors">
                        <div className="rounded-xl bg-purple-500/10 w-fit p-3 mb-6 ring-1 ring-purple-500/20 group-hover:bg-purple-500/20 transition-colors">
                            <Brain className="h-6 w-6 text-purple-400" />
                        </div>
                        <h3 className="text-white font-bold text-lg mb-3">Neural Reasoning</h3>
                        <p className="text-slate-400 text-sm leading-relaxed">
                            Powered by Gemini 3.1 Pro for complex architectural decisions and deep refactoring.
                        </p>
                    </div>

                    <div className="glass-panel p-8 rounded-2xl group hover:border-sky-500/30 transition-colors">
                        <div className="rounded-xl bg-sky-500/10 w-fit p-3 mb-6 ring-1 ring-sky-500/20 group-hover:bg-sky-500/20 transition-colors">
                            <Zap className="h-6 w-6 text-sky-400" />
                        </div>
                        <h3 className="text-white font-bold text-lg mb-3">Warp Speed</h3>
                        <p className="text-slate-400 text-sm leading-relaxed">
                            Sub-second latency with Gemini 3 Flash for rapid prototyping and CLI interactions.
                        </p>
                    </div>

                    <div className="glass-panel p-8 rounded-2xl group hover:border-emerald-500/30 transition-colors">
                        <div className="rounded-xl bg-emerald-500/10 w-fit p-3 mb-6 ring-1 ring-emerald-500/20 group-hover:bg-emerald-500/20 transition-colors">
                            <Box className="h-6 w-6 text-emerald-400" />
                        </div>
                        <h3 className="text-white font-bold text-lg mb-3">1M Context</h3>
                        <p className="text-slate-400 text-sm leading-relaxed">
                            Ingest entire codebases effortlessly with a massive 1 million token context window.
                        </p>
                    </div>

                    <div className="glass-panel p-8 rounded-2xl group hover:border-amber-500/30 transition-colors">
                        <div className="rounded-xl bg-amber-500/10 w-fit p-3 mb-6 ring-1 ring-amber-500/20 group-hover:bg-amber-500/20 transition-colors">
                            <Shield className="h-6 w-6 text-amber-400" />
                        </div>
                        <h3 className="text-white font-bold text-lg mb-3">Secure Link</h3>
                        <p className="text-slate-400 text-sm leading-relaxed">
                            Enterprise-grade security with encrypted handshakes and CLI-first authentication.
                        </p>
                    </div>
                </div>
            </div>

            {/* Integration Section */}
            <div className="bg-[#08080c] border-y border-white/5">
                <div className="mx-auto max-w-6xl px-8 py-24">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <h2 className="text-4xl font-bold text-white mb-6 tracking-tight leading-tight">
                                Simply Point and<br />
                                Execute.
                            </h2>
                            <p className="text-lg text-slate-400 mb-8 leading-relaxed">
                                Use your existing OpenAI SDKs or standard HTTP clients. Changing one line of code unlocks the most powerful models on the planet.
                            </p>

                            <ul className="space-y-4 mb-10">
                                {[
                                    'Standard OpenAI v1 API compatibility',
                                    'Streaming responses for real-time agility',
                                    'Advanced function calling support',
                                    'Robust credit management ledger'
                                ].map((item) => (
                                    <li key={item} className="flex items-center gap-3 text-slate-300">
                                        <div className="h-1.5 w-1.5 rounded-full bg-sky-500" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="glass-panel rounded-2xl p-1 overflow-hidden neural-glow-alt">
                            <div className="bg-[#050508] rounded-[15px] p-6 font-mono text-sm">
                                <div className="flex items-center gap-1.5 mb-6">
                                    <div className="w-3 h-3 rounded-full bg-rose-500/20 border border-rose-500/30" />
                                    <div className="w-3 h-3 rounded-full bg-amber-500/20 border border-amber-500/30" />
                                    <div className="w-3 h-3 rounded-full bg-emerald-500/20 border border-emerald-500/30" />
                                    <span className="ml-2 text-slate-600 text-xs">Terminal — bash</span>
                                </div>
                                <div className="space-y-2">
                                    <p className="text-emerald-400"># Interface with the Neural Mind</p>
                                    <p className="text-slate-300">curl https://api.mariecoder.com/v1/chat/completions \</p>
                                    <p className="text-slate-300">  -H &quot;Authorization: Bearer <span className="text-sky-400">NEURAL_KEY</span>&quot; \</p>
                                    <p className="text-slate-300">  -d &apos;&#123;</p>
                                    <p className="text-slate-300 ml-4">  &quot;model&quot;: &quot;<span className="text-purple-400">gemini-3.1-pro</span>&quot;,</p>
                                    <p className="text-slate-300 ml-4">  &quot;messages&quot;: [&#123;&quot;role&quot;: &quot;user&quot;, &quot;content&quot;: &quot;Refactor this...&quot;&#125;]</p>
                                    <p className="text-slate-300">  &#125;&apos;</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}