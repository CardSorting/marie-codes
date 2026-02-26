import { InfoPage } from '../components/InfoPage';
import { Briefcase, ArrowRight } from 'lucide-react';

export function Careers() {
    return (
        <InfoPage title="Careers" subtitle="Help us build the neural infrastructure of tomorrow." icon={Briefcase}>
            <div className="space-y-12">
                <section>
                    <h2 className="text-2xl font-bold text-white mb-4">Why MarieCoder?</h2>
                    <p className="text-gray-400 leading-relaxed">
                        We are a small, distributed team of engineers and designers passionate about making AI
                        accessible and easy to use. We value autonomy, technical excellence, and user-centric design.
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-bold text-white mb-6">Open Positions</h2>
                    <div className="space-y-4">
                        {[
                            { title: 'Senior Backend Engineer', location: 'Remote / Global', type: 'Full-time' },
                            { title: 'Frontend Engineer (React)', location: 'Remote / Global', type: 'Full-time' },
                            { title: 'AI Developer Advocate', location: 'Remote / Global', type: 'Full-time' },
                        ].map((job, i) => (
                            <div key={i} className="flex items-center justify-between p-6 rounded-xl border border-gray-800 bg-gray-900/30 group hover:border-purple-500/50 transition-all cursor-pointer">
                                <div>
                                    <h3 className="text-white font-bold group-hover:text-purple-400 transition-colors">{job.title}</h3>
                                    <div className="flex gap-4 mt-1">
                                        <span className="text-gray-500 text-xs">{job.location}</span>
                                        <span className="text-gray-500 text-xs">•</span>
                                        <span className="text-gray-500 text-xs">{job.type}</span>
                                    </div>
                                </div>
                                <ArrowRight className="h-5 w-5 text-gray-600 group-hover:text-purple-400 group-hover:translate-x-1 transition-all" />
                            </div>
                        ))}
                    </div>
                </section>
            </div>
        </InfoPage>
    );
}
