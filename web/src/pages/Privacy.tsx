import { InfoPage } from '../components/InfoPage';
import { ShieldAlert } from 'lucide-react';

export function Privacy() {
    return (
        <InfoPage title="Privacy Policy" subtitle="Last updated: February 25, 2026" icon={ShieldAlert}>
            <div className="prose prose-invert max-w-none">
                <section className="mb-8">
                    <h2 className="text-xl font-bold text-white mb-4">1. Data Collection</h2>
                    <p className="text-gray-400 text-sm leading-relaxed">
                        MarieCoder collects minimal data required to provide our service. This includes account information,
                        API usage statistics, and technical logs. We do not store or inspect the content of your AI prompts
                        or responses unless explicitly required for debugging with your consent.
                    </p>
                </section>
                <section className="mb-8">
                    <h2 className="text-xl font-bold text-white mb-4">2. Integration with Google Vertex AI</h2>
                    <p className="text-gray-400 text-sm leading-relaxed">
                        When you use MarieCoder, your data is processed by Google Cloud Vertex AI. Your prompts and
                        data sent through our API are subject to Google's privacy protocols, which ensure that data
                        is not used to train generic models.
                    </p>
                </section>
                <section className="mb-8">
                    <h2 className="text-xl font-bold text-white mb-4">3. Your Rights</h2>
                    <p className="text-gray-400 text-sm leading-relaxed">
                        You have the right to access, export, or delete your personal data. You can manage your
                        account settings through the MarieCoder dashboard or contact us for assistance.
                    </p>
                </section>
            </div>
        </InfoPage>
    );
}
