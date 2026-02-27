import { InfoPage } from '../components/InfoPage';
import { DollarSign, Check, Zap, Brain, Shield, Users, ArrowRight } from 'lucide-react';

export function Pricing() {
    const plans = [
        {
            name: 'Initiate',
            price: '$0',
            description: 'Perfect for exploring the sentient mind.',
            icon: Zap,
            features: [
                '100 requests per day',
                'Gemini 3 Flash access',
                'Basic Neural Link',
                'Standard support'
            ],
            button: 'Begin Exploration',
            current: true
        },
        {
            name: 'Pro',
            price: '$20',
            duration: '/mo',
            description: 'For high-precision agentic workflows.',
            icon: Brain,
            features: [
                'Unlimited neural requests',
                'Gemini 3.1 Pro & Flash',
                'Priority Handshake priority',
                '1M context window',
                'Advanced Autonomy Levels'
            ],
            button: 'Upgrade to Pro',
            highlight: true
        },
        {
            name: 'Foundations',
            price: 'Custom',
            description: 'Secure, dedicated cognitive infrastructure.',
            icon: Shield,
            features: [
                'Unlimited team usage',
                'SLA guarantees',
                'Custom model tuning',
                'Private Neural Gateway',
                'Dedicated mind-state manager'
            ],
            button: 'Contact Architect'
        }
    ];

    return (
        <InfoPage title="Cognitive Investment" subtitle="Transparent pricing for state-of-the-art mental models." icon={DollarSign}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                {plans.map((plan) => (
                    <div
                        key={plan.name}
                        className={`glass-panel rounded-3xl p-8 flex flex-col relative transition-all duration-500 overflow-hidden ${plan.highlight
                            ? 'border-sky-500/30 neural-glow ring-1 ring-sky-500/20'
                            : 'border-white/5'
                            }`}
                    >
                        {plan.highlight && (
                            <div className="absolute top-0 right-0 p-2 px-4 bg-sky-500 text-[10px] font-bold text-white uppercase tracking-widest rounded-bl-xl">
                                Recommended
                            </div>
                        )}

                        <div className="mb-8">
                            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-6 ring-1 ring-white/10 ${plan.highlight ? 'bg-sky-500/10 text-sky-400' : 'bg-white/5 text-slate-400'}`}>
                                <plan.icon className="w-6 h-6" />
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                            <div className="flex items-baseline gap-1 mb-4">
                                <span className="text-4xl font-bold text-white tracking-tighter">{plan.price}</span>
                                {plan.duration && <span className="text-slate-500 font-medium">{plan.duration}</span>}
                            </div>
                            <p className="text-slate-400 text-sm leading-relaxed">{plan.description}</p>
                        </div>

                        <ul className="space-y-4 mb-10 flex-1">
                            {plan.features.map((feature) => (
                                <li key={feature} className="flex items-start gap-3 text-sm text-slate-300">
                                    <div className="mt-1 rounded-full p-0.5 bg-emerald-500/10 ring-1 ring-emerald-500/20">
                                        <Check className="h-3 w-3 text-emerald-400" />
                                    </div>
                                    {feature}
                                </li>
                            ))}
                        </ul>

                        <button className={`w-full py-4 px-4 rounded-2xl font-bold transition-all active:scale-[0.98] ${plan.highlight
                            ? 'bg-sky-500 text-white hover:bg-sky-400 shadow-[0_0_20px_-5px_rgba(14,165,233,0.5)]'
                            : 'bg-white/5 text-slate-300 hover:bg-white/10 border border-white/5'
                            }`}>
                            {plan.button}
                        </button>
                    </div>
                ))}
            </div>

            <div className="glass-panel rounded-3xl p-10 text-center border-white/5 relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,hsla(195,90%,50%,0.05),transparent_70%)]" />
                <div className="relative">
                    <div className="flex justify-center mb-6">
                        <Users className="w-10 h-10 text-sky-400/50" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-4">On-Demand Cognition</h3>
                    <p className="text-slate-400 max-w-2xl mx-auto leading-relaxed">
                        Need more than what&apos;s in our collective plans? We offer high-volume, pay-as-you-go mental models for
                        developers who require elastic cognitive scale without monthly constraints.
                    </p>
                    <button className="mt-8 text-sky-400 hover:text-sky-300 text-sm font-bold flex items-center gap-2 mx-auto group">
                        Inquire about credits <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                </div>
            </div>
        </InfoPage>
    );
}
