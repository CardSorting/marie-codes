

export function DocsApi() {
    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-4xl font-bold text-white mb-4">API Reference</h1>
                <p className="text-gray-400 text-lg">Detailed specifications for the MarieCoder API.</p>
            </div>
            <section id="introduction">
                <h2 className="text-2xl font-bold text-white mb-4">Base URL</h2>
                <pre className="bg-gray-900 border border-gray-800 rounded-lg p-4 text-purple-400">
                    https://api.mariecoder.com/v1
                </pre>
            </section>

            <section id="authentication">
                <h2 className="text-2xl font-bold text-white mb-4">Authentication</h2>
                <p className="text-gray-400 text-sm mb-4">
                    All API requests must be authenticated using a Bearer token in the `Authorization` header.
                </p>
                <pre className="bg-gray-900 border border-gray-800 rounded-lg p-4 text-gray-300">
                    Authorization: Bearer YOUR_API_KEY
                </pre>
            </section>

            <section id="endpoints">
                <h2 className="text-2xl font-bold text-white mb-4">Endpoints</h2>
                <div className="space-y-4">
                    {[
                        { method: 'POST', path: '/chat/completions', desc: 'Create a chat completion using Gemini models.' },
                        { method: 'GET', path: '/models', desc: 'List available models and their capabilities.' },
                    ].map((endpoint, i) => (
                        <div key={i} className="rounded-xl border border-gray-800 bg-gray-900/30 p-6">
                            <div className="flex items-center gap-3 mb-2">
                                <span className="text-xs font-bold px-2 py-1 rounded bg-green-500/10 text-green-400">{endpoint.method}</span>
                                <span className="text-white font-mono">{endpoint.path}</span>
                            </div>
                            <p className="text-gray-400 text-xs">{endpoint.desc}</p>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}
