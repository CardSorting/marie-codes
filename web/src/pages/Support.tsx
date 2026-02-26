import { InfoPage } from '../components/InfoPage';
import { HelpCircle, MessageCircle, Mail } from 'lucide-react';

export function Support() {
    return (
        <InfoPage title="Support" subtitle="We're here to help you build." icon={HelpCircle}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                <div className="rounded-xl border border-gray-800 bg-gray-900/30 p-6 hover:border-purple-500/50 transition-colors">
                    <MessageCircle className="h-6 w-6 text-purple-400 mb-4" />
                    <h3 className="text-white font-bold mb-2">Community Discord</h3>
                    <p className="text-gray-400 text-sm mb-4">
                        Join our vibrant community of developers. Get help, share ideas, and see what others are building.
                    </p>
                    <button className="text-purple-400 font-medium hover:text-purple-300 transition-colors">Join Discord →</button>
                </div>
                <div className="rounded-xl border border-gray-800 bg-gray-900/30 p-6 hover:border-purple-500/50 transition-colors">
                    <Mail className="h-6 w-6 text-blue-400 mb-4" />
                    <h3 className="text-white font-bold mb-2">Email Support</h3>
                    <p className="text-gray-400 text-sm mb-4">
                        For billing inquiries or enterprise support, our team is directly available via email.
                    </p>
                    <button className="text-blue-400 font-medium hover:text-blue-300 transition-colors">Contact Support →</button>
                </div>
            </div>

            <section>
                <h2 className="text-2xl font-bold text-white mb-6">Frequently Asked Questions</h2>
                <div className="space-y-6">
                    {[
                        { q: 'Is MarieCoder compatible with OpenAI SDKs?', a: 'Yes! Simply change your base URL to our endpoint and use your MarieCoder API key.' },
                        { q: 'Which Gemini models are supported?', a: 'We currently support Gemini 3 Flash and Gemini 3 Pro via Vertex AI.' },
                        { q: 'How is data privacy handled?', a: 'We do not train on your data. All requests are proxied directly to Vertex AI under strict privacy protocols.' }
                    ].map((faq, i) => (
                        <div key={i} className="border-b border-gray-800 pb-6">
                            <h3 className="text-white font-medium mb-2">{faq.q}</h3>
                            <p className="text-gray-400 text-sm">{faq.a}</p>
                        </div>
                    ))}
                </div>
            </section>
        </InfoPage>
    );
}
