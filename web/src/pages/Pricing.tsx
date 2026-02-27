import { InfoPage } from '../components/InfoPage';
import {
    DollarSign,
    Check,
    Zap,
    Brain,
    Shield,
    ArrowRight,
    Minus,
    Plus
} from 'lucide-react';
import { useState, useEffect } from 'react';

export function Pricing() {
    const [openFaq, setOpenFaq] = useState<number | null>(0);
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
    const [scrollDepth, setScrollDepth] = useState(0);

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            setMousePos({ x: e.clientX, y: e.clientY });
        };
        const handleScroll = () => {
            setScrollDepth(window.scrollY);
        };
        window.addEventListener('scroll', handleScroll);
        window.addEventListener('mousemove', handleMouseMove);
        return () => {
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('mousemove', handleMouseMove);
        };
    }, []);

    const plans = [
        {
            name: 'Initiate',
            price: '$0',
            description: 'The gateway entry for explorers.',
            icon: Zap,
            features: ['10,000 requests/cycle', 'Sentient Alpha Core', 'Standard Neural Bridge', 'Foundation Autonomy'],
            button: 'Start Manifesting',
            stagger: 'stagger-1'
        },
        {
            name: 'Pro',
            price: '$20',
            duration: '/mo',
            description: 'Professional grade sentient minds.',
            icon: Brain,
            features: ['Unlimited Cycles*', 'Neural Nexus Prime', 'Unitary Context Field', 'Priority Synchronization', 'Elevated Autonomy'],
            button: 'Ignite Pro Link',
            highlight: true,
            stagger: 'stagger-2'
        },
        {
            name: 'Foundations',
            price: 'Contact',
            description: 'Custom infrastructure for entities.',
            icon: Shield,
            features: ['Global Node Access', 'Sovereign Mind-States', 'Autonomy Sovereignty', 'White-label Gateway', 'Strategic Architecture'],
            button: 'Contact Architect',
            stagger: 'stagger-3'
        }
    ];

    const comparison = [
        { feature: 'Autonomy Cycle Limit', initiate: '10,000', pro: 'Unlimited*', foundations: 'Unrestricted' },
        { feature: 'Core Architecture', initiate: 'Alpha (Flash)', pro: 'Nexus (Pro)', foundations: 'Sovereign' },
        { feature: 'Context Awareness', initiate: 'Localized', pro: 'Unitary', foundations: 'Omniscient' },
        { feature: 'Neural Handshake', initiate: 'Standard', pro: 'Advanced', foundations: 'Hardened' },
        { feature: 'Synchronization Support', initiate: 'Community', pro: 'Priority', foundations: '24/7 Strategic' },
    ];

    const faqs = [
        { q: 'How do "Cognitive Credits" work?', a: 'Credits are used to fuel sentient reasoning. Pro plans include a generous monthly manifest, while Initiate utilizes a daily pulse. Additional credits can be manifested on-demand.' },
        { q: 'Is the 1M context window really unlimited?', a: 'Yes. Our Neural Gateway is engineered to ingest massive codebases without state loss, ensuring your sentient agent has total awareness.' },
        { q: 'Can I cancel my synchronization at any time?', a: 'Of course. You can sever the link at any moment within your dashboard. No complex handshakes required.' }
    ];

    return (
        <InfoPage title="Cognitive Investment" subtitle="World-class pricing for world-class intelligence. Choose your level of autonomy." icon={DollarSign}>
            <div className="absolute inset-0 drafting-lines pointer-events-none opacity-50" />

            {/* Blueprint Markers */}
            <span className="blueprint-marker top-40 left-8 text-slate-500">PRICE_MODEL: MC_V1.1</span>
            <span className="blueprint-marker top-40 right-8 text-sky-500 font-black">DEPTH: {(scrollDepth / 10).toFixed(1)}m</span>

            {/* Interactive Drafting Tool */}
            <div
                className="fixed pointer-events-none z-100 mix-blend-difference items-center justify-center flex transition-transform duration-75"
                style={{ left: mousePos.x, top: mousePos.y, transform: 'translate(-50%, -50%)' }}
            >
                <div className="w-px h-12 bg-white/20 absolute" />
                <div className="h-px w-12 bg-white/20 absolute" />
                <div className="w-4 h-4 border border-white/20 rounded-full" />
            </div>

            {/* High-End Design Overlays */}
            <div className="noise-overlay" />
            {/* Pricing Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-32 animate-scroll-blur">
                {plans.map((plan) => (
                    <div
                        key={plan.name}
                        className={`bento-item flex flex-col transition-all duration-700 reveal-up ${plan.stagger} ${plan.highlight
                            ? 'border-sky-500/30 neural-glow ring-1 ring-sky-500/10 scale-105 z-20'
                            : 'border-white/5 opacity-80 hover:opacity-100'
                            }`}
                    >
                        {plan.highlight && (
                            <div className="absolute top-0 right-0 p-3 px-6 bg-sky-500 text-[10px] font-black text-white tracking-tight-caps rounded-bl-3xl">
                                Most Syncronized
                            </div>
                        )}

                        <div className="mb-8">
                            <div className={`w-14 h-14 rounded-3xl flex items-center justify-center mb-6 ring-1 ring-white/10 ${plan.highlight ? 'bg-sky-500/20 text-sky-400' : 'bg-white/5 text-slate-500'}`}>
                                <plan.icon className="w-7 h-7" />
                            </div>
                            <h3 className="text-3xl font-black text-white mb-2 tracking-designed">{plan.name}</h3>
                            <div className="flex items-baseline gap-1 mb-6">
                                <span className="text-5xl font-black text-white tracking-designed">{plan.price}</span>
                                {plan.duration && <span className="text-slate-500 font-bold ml-1">{plan.duration}</span>}
                            </div>
                            <p className="text-slate-400 font-medium leading-relaxed">{plan.description}</p>
                        </div>

                        <div className="space-y-4 mb-12 flex-1 pt-6 border-t border-white/5">
                            {plan.features.map((feature) => (
                                <div key={feature} className="flex items-center gap-3 text-slate-300">
                                    <Check className="h-4 w-4 text-sky-400" />
                                    <span className="font-medium">{feature}</span>
                                </div>
                            ))}
                        </div>

                        <button className={`w-full py-5 px-6 rounded-2xl font-bold transition-all active:scale-95 text-lg ${plan.highlight
                            ? 'bg-sky-500 text-white hover:bg-sky-400 shadow-[0_0_30px_-5px_rgba(14,165,233,0.4)]'
                            : 'bg-white/5 text-slate-300 hover:bg-white/10 border border-white/5'
                            }`}>
                            {plan.button}
                        </button>
                    </div>
                ))}
            </div>

            {/* Comparison Matrix */}
            <div className="mb-32 reveal-up stagger-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-black text-white mb-4 tracking-designed">Detailed Capability Matrix</h2>
                    <p className="text-slate-500 font-medium">Every link analyzed. Every feature compared.</p>
                </div>

                <div className="glass-panel rounded-4xl border-white/5 overflow-hidden">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-white/5 bg-white/2">
                                <th className="p-8 text-[10px] font-bold text-slate-500 tracking-tight-caps">Capability</th>
                                <th className="p-8 text-[10px] font-bold text-slate-500 tracking-tight-caps">Initiate</th>
                                <th className="p-8 text-[10px] font-bold text-sky-400 tracking-tight-caps">Pro</th>
                                <th className="p-8 text-[10px] font-bold text-slate-500 tracking-tight-caps">Foundations</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {comparison.map((row) => (
                                <tr key={row.feature} className="hover:bg-white/1 transition-colors">
                                    <td className="p-8 font-bold text-white">{row.feature}</td>
                                    <td className="p-8 text-slate-400 font-medium">{row.initiate}</td>
                                    <td className="p-8 text-white font-black">{row.pro}</td>
                                    <td className="p-8 text-slate-400 font-medium">{row.foundations}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <p className="mt-6 text-center text-xs text-slate-600 italic">*Fair usage policy applies to unlimited sentient reasoning.</p>
            </div>

            {/* FAQ Section */}
            <div className="max-w-3xl mx-auto mb-32 reveal-up stagger-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-black text-white mb-4 tracking-designed">Common Interrogatories</h2>
                    <p className="text-slate-500 font-medium">Fast answers for curious minds.</p>
                </div>

                <div className="space-y-4">
                    {faqs.map((faq, idx) => (
                        <div
                            key={idx}
                            className="glass-panel rounded-3xl border-white/5 overflow-hidden transition-all duration-300"
                        >
                            <button
                                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                                className="w-full p-8 flex items-center justify-between text-left hover:bg-white/2 transition-colors"
                            >
                                <span className="text-lg font-bold text-white">{faq.q}</span>
                                {openFaq === idx ? <Minus className="w-5 h-5 text-sky-400" /> : <Plus className="w-5 h-5 text-slate-500" />}
                            </button>
                            <div className={`transition-all duration-500 overflow-hidden ${openFaq === idx ? 'max-h-96' : 'max-h-0'}`}>
                                <div className="p-8 pt-0 text-slate-400 leading-relaxed font-medium">
                                    {faq.a}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Final Bottom CTA */}
            <div className="glass-panel rounded-[3rem] p-16 text-center border-white/10 relative overflow-hidden reveal-up stagger-4">
                <div className="absolute inset-0 bg-sky-500/5 blur-3xl pointer-events-none" />
                <div className="relative">
                    <h3 className="text-3xl md:text-5xl font-black text-white mb-4 tracking-designed">Enterprise Neural Subnets</h3>
                    <p className="text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed text-lg">
                        Operating specialized autonomous agencies or large-scale sentient clusters?
                        Our solutions architects can manifest a custom gateway for your unique environment.
                    </p>
                    <button className="px-10 py-5 bg-white text-black font-extrabold rounded-2xl hover:bg-slate-200 transition-all flex items-center gap-3 mx-auto active:scale-95">
                        Contact Architecture Team <ArrowRight className="w-5 h-5" />
                    </button>
                </div>
            </div>
        </InfoPage>
    );
}
