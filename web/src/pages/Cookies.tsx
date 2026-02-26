import { InfoPage } from '../components/InfoPage';
import { Cookie } from 'lucide-react';

export function Cookies() {
    return (
        <InfoPage title="Cookie Policy" subtitle="Last updated: February 25, 2026" icon={Cookie}>
            <div className="prose prose-invert max-w-none">
                <section className="mb-8">
                    <h2 className="text-xl font-bold text-white mb-4">How we use cookies</h2>
                    <p className="text-gray-400 text-sm leading-relaxed">
                        MarieCoder uses essential cookies to manage your session and authentication state. These
                        cookies are necessary for the website to function properly and cannot be switched off in
                        our systems.
                    </p>
                </section>
                <section className="mb-8">
                    <h2 className="text-xl font-bold text-white mb-4">Analytics</h2>
                    <p className="text-gray-400 text-sm leading-relaxed">
                        We use minimal analytics cookies to understand how users interact with our site, helping us
                        to improve the user experience and performance of the platform.
                    </p>
                </section>
            </div>
        </InfoPage>
    );
}
