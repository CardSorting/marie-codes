import { InfoPage } from '../components/InfoPage';
import { Scale } from 'lucide-react';

export function Terms() {
    return (
        <InfoPage title="Terms of Service" subtitle="Last updated: February 25, 2026" icon={Scale}>
            <div className="prose prose-invert max-w-none">
                <section className="mb-8">
                    <h2 className="text-xl font-bold text-white mb-4">1. Acceptance of Terms</h2>
                    <p className="text-gray-400 text-sm leading-relaxed">
                        By accessing MarieCoder, you agree to be bound by these Terms of Service and all applicable
                        laws and regulations. If you do not agree with any of these terms, you are prohibited from
                        using or accessing this site.
                    </p>
                </section>
                <section className="mb-8">
                    <h2 className="text-xl font-bold text-white mb-4">2. Use License</h2>
                    <p className="text-gray-400 text-sm leading-relaxed">
                        We grant you a personal, non-exclusive, non-transferable license to use the MarieCoder API
                        for your applications, subject to your chosen plan's rate limits and conditions.
                    </p>
                </section>
                <section className="mb-8">
                    <h2 className="text-xl font-bold text-white mb-4">3. Prohibited Use</h2>
                    <p className="text-gray-400 text-sm leading-relaxed">
                        You may not use MarieCoder for any illegal activities, including but not limited to
                        generating harmful content, spamming, or attempting to reverse engineer the underlying AI models.
                    </p>
                </section>
            </div>
        </InfoPage>
    );
}
