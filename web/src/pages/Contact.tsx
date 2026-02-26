import { InfoPage } from '../components/InfoPage';
import { Send, MapPin, Phone } from 'lucide-react';

export function Contact() {
    return (
        <InfoPage title="Contact Us" subtitle="Get in touch with the MarieCoder team." icon={Send}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div>
                    <h2 className="text-2xl font-bold text-white mb-6">Send us a message</h2>
                    <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-1">Name</label>
                            <input type="text" className="w-full bg-gray-900 border border-gray-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-purple-500 transition-colors" placeholder="Jane Doe" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-1">Email</label>
                            <input type="email" className="w-full bg-gray-900 border border-gray-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-purple-500 transition-colors" placeholder="jane@example.com" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-1">Message</label>
                            <textarea className="w-full bg-gray-900 border border-gray-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-purple-500 transition-colors min-h-[150px]" placeholder="How can we help?"></textarea>
                        </div>
                        <button className="bg-purple-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-purple-700 transition-colors">Send Message</button>
                    </form>
                </div>
                <div className="space-y-8">
                    <div>
                        <h2 className="text-2xl font-bold text-white mb-6">Reach out directly</h2>
                        <div className="space-y-6">
                            <div className="flex gap-4">
                                <MapPin className="h-6 w-6 text-purple-400 shrink-0" />
                                <div>
                                    <h3 className="text-white font-bold">Main HQ</h3>
                                    <p className="text-gray-400 text-sm">Sovereign Intelligence District,<br />Neural Valley, 94043</p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <Send className="h-6 w-6 text-blue-400 shrink-0" />
                                <div>
                                    <h3 className="text-white font-bold">Email</h3>
                                    <p className="text-gray-400 text-sm hover:text-blue-400 transition-colors cursor-pointer">hello@mariecoder.com</p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <Phone className="h-6 w-6 text-green-400 shrink-0" />
                                <div>
                                    <h3 className="text-white font-bold">Phone</h3>
                                    <p className="text-gray-400 text-sm">+1 (555) MARIE-AI</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </InfoPage>
    );
}
