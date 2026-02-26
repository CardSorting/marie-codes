import { InfoPage } from '../components/InfoPage';
import { Newspaper } from 'lucide-react';

export function Blog() {
    return (
        <InfoPage title="Blog" subtitle="Insights, updates, and engineering stories." icon={Newspaper}>
            <div className="space-y-12">
                {[
                    {
                        title: 'Announcing Gemini 1.5 Pro Support',
                        date: 'May 14, 2024',
                        excerpt: 'Developers can now access the massive 1M token context window of Gemini 1.5 Pro directly through MarieCoder.',
                        tags: ['Update', 'Gemini']
                    },
                    {
                        title: 'Optimizing Vertex AI Latency',
                        date: 'April 22, 2024',
                        excerpt: 'How we reduced global round-trip times by 30% using edge caching and intelligent routing.',
                        tags: ['Engineering', 'Performance']
                    },
                    {
                        title: 'The Future of OpenAI-Compatible APIs',
                        date: 'March 10, 2024',
                        excerpt: 'Why interoperability is key to the next wave of AI development and how MarieCoder is leading the charge.',
                        tags: ['Vision']
                    }
                ].map((post, i) => (
                    <article key={i} className="group cursor-pointer">
                        <div className="flex gap-4 mb-2">
                            {post.tags.map(tag => (
                                <span key={tag} className="text-[10px] uppercase tracking-wider font-bold text-purple-500 bg-purple-500/10 px-2 py-1 rounded">
                                    {tag}
                                </span>
                            ))}
                            <span className="text-gray-500 text-xs">{post.date}</span>
                        </div>
                        <h3 className="text-xl font-bold text-white group-hover:text-purple-400 transition-colors mb-2">{post.title}</h3>
                        <p className="text-gray-400 text-sm leading-relaxed">{post.excerpt}</p>
                    </article>
                ))}
            </div>
        </InfoPage>
    );
}
