import { InfoPage } from '../components/InfoPage';
import { DollarSign, Check } from 'lucide-react';

export function Pricing() {
    const plans = [
        {
            name: 'Free',
            price: '$0',
            description: 'Perfect for exploring Gemini capabilities.',
            features: ['100 requests per day', 'Gemini 3 Flash access', 'Standard support'],
            button: 'Get Started',
            current: true
        },
        {
            name: 'Pro',
            price: '$20',
            duration: '/mo',
            description: 'For power users and small teams.',
            features: ['Unlimited requests', 'Gemini 3 Pro & Flash', 'Priority support', '1M context window'],
            button: 'Upgrade to Pro',
            highlight: true
        },
        {
            name: 'Enterprise',
            price: 'Custom',
            description: 'Dedicated resources for large organizations.',
            features: ['Unlimited usage', 'SLA guarantees', 'Custom model tuning', 'Dedicated account manager'],
            button: 'Contact Sales'
        }
    ];

    return (
        <InfoPage title="Pricing" subtitle="Simple, transparent pricing for every developer." icon={DollarSign}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                {plans.map((plan) => (
                    <div
                        key={plan.name}
                        className={`rounded-2xl border p-8 flex flex-col ${plan.highlight
                                ? 'border-purple-500 bg-purple-500/5 ring-1 ring-purple-500'
                                : 'border-gray-800 bg-gray-900/50'
                            }`}
                    >
                        <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
                        <div className="flex items-baseline gap-1 mb-4">
                            <span className="text-4xl font-bold text-white">{plan.price}</span>
                            {plan.duration && <span className="text-gray-400">{plan.duration}</span>}
                        </div>
                        <p className="text-gray-400 text-sm mb-8">{plan.description}</p>
                        <ul className="space-y-4 mb-8 flex-1">
                            {plan.features.map((feature) => (
                                <li key={feature} className="flex items-start gap-3 text-sm text-gray-300">
                                    <Check className="h-5 w-5 text-purple-400 shrink-0" />
                                    {feature}
                                </li>
                            ))}
                        </ul>
                        <button className={`w-full py-3 px-4 rounded-xl font-medium transition-all ${plan.highlight
                                ? 'bg-purple-600 text-white hover:bg-purple-700 shadow-lg shadow-purple-500/20'
                                : 'bg-gray-800 text-gray-200 hover:bg-gray-700'
                            }`}>
                            {plan.button}
                        </button>
                    </div>
                ))}
            </div>

            <div className="rounded-2xl border border-gray-800 bg-gray-900/30 p-8 text-center">
                <h3 className="text-xl font-bold text-white mb-4">Pay as you go</h3>
                <p className="text-gray-400 mb-0">
                    Need more than what's in our plans? We offer flexible pay-as-you-go pricing for
                    developers who need high-volume access without a monthly commitment.
                </p>
            </div>
        </InfoPage>
    );
}
