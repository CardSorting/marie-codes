import { InfoPage } from '../components/InfoPage';
import { Users, Shield, Zap, Heart } from 'lucide-react';

export function About() {
    return (
        <InfoPage title="About MarieCoder" subtitle="The bridge to next-generation AI intelligence." icon={Users}>
            <div className="space-y-12">
                <section>
                    <h2 className="text-2xl font-bold text-white mb-4">Our Mission</h2>
                    <p className="text-gray-300 leading-relaxed text-lg">
                        MarieCoder was born from a simple observation: Google's Gemini models are incredibly powerful,
                        but many developers are already deeply integrated into the OpenAI ecosystem.
                        We built MarieCoder to bridge that gap, providing a seamless, world-class API that brings
                        Vertex AI's performance to your existing workflows.
                    </p>
                </section>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="rounded-xl border border-gray-800 bg-gray-900/30 p-6">
                        <Zap className="h-6 w-6 text-purple-400 mb-4" />
                        <h3 className="text-white font-bold mb-2">Performance First</h3>
                        <p className="text-gray-400 text-sm">
                            We optimize every request path to ensure minimal latency, making Gemini feel native to your application.
                        </p>
                    </div>
                    <div className="rounded-xl border border-gray-800 bg-gray-900/30 p-6">
                        <Shield className="h-6 w-6 text-blue-400 mb-4" />
                        <h3 className="text-white font-bold mb-2">Secure & Scalable</h3>
                        <p className="text-gray-400 text-sm">
                            Built on enterprise-grade infrastructure, we handle your data with the highest security standards.
                        </p>
                    </div>
                </div>

                <section className="rounded-2xl bg-purple-600 p-8 text-center text-white">
                    <Heart className="h-10 w-10 mx-auto mb-4" />
                    <h2 className="text-2xl font-bold mb-4">Built by Developers, for Developers</h2>
                    <p className="max-w-2xl mx-auto opacity-90">
                        We believe that the best tools are invisible. Our goal is to make AI integration so simple
                        that you can focus on what matters: building amazing things for your users.
                    </p>
                </section>
            </div>
        </InfoPage>
    );
}
