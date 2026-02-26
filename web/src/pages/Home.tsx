import { Link } from 'react-router-dom';
import { Zap, Box, Key, Code, ArrowRight, Sparkles } from 'lucide-react';

export function Home() {
    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <div className="relative overflow-hidden border-b border-gray-800 bg-gradient-to-b from-gray-900 to-gray-950">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-900/20 via-transparent to-transparent" />
                <div className="relative mx-auto max-w-6xl px-8 py-24">
                    <div className="flex items-center gap-2 text-purple-400 mb-6">
                        <Sparkles className="h-5 w-5" />
                        <span className="text-sm font-medium">OpenRouter-style API for Vertex AI</span>
                    </div>
                    <h1 className="text-5xl font-bold text-white mb-6 leading-tight">
                        Access Gemini Models<br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
                            with OpenAI Compatibility
                        </span>
                    </h1>
                    <p className="text-xl text-gray-400 max-w-2xl mb-8">
                        MarieCoder provides a simple, OpenRouter-style API to access Google's latest Gemini models
                        through Vertex AI. Use your existing OpenAI SDK with minimal changes.
                    </p>
                    <div className="flex items-center gap-4">
                        <Link
                            to="/developers/api-keys"
                            className="inline-flex items-center gap-2 rounded-lg bg-purple-600 px-6 py-3 text-sm font-medium text-white hover:bg-purple-700 transition-colors"
                        >
                            <Key className="h-4 w-4" />
                            Get API Key
                        </Link>
                        <Link
                            to="/docs"
                            className="inline-flex items-center gap-2 rounded-lg border border-gray-700 px-6 py-3 text-sm font-medium text-gray-300 hover:bg-gray-800 transition-colors"
                        >
                            <Code className="h-4 w-4" />
                            Read Docs
                        </Link>
                    </div>
                </div>
            </div>

            {/* Quick Start */}
            <div className="mx-auto max-w-6xl px-8 py-16">
                <h2 className="text-2xl font-bold text-white mb-8">Quick Start</h2>
                <div className="rounded-xl border border-gray-800 bg-gray-900/50 p-6 mb-8">
                    <p className="text-gray-400 text-sm mb-4">Make your first API call:</p>
                    <pre className="bg-gray-950 rounded-lg p-4 overflow-x-auto text-sm">
                        <code className="text-gray-300">
                            {`curl https://api.mariecoder.com/v1/chat/completions \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "gemini-3-flash",
    "messages": [{"role": "user", "content": "Hello!"}]
  }'`}
                        </code>
                    </pre>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <Link
                        to="/models"
                        className="group rounded-xl border border-gray-800 bg-gray-900/30 p-6 hover:bg-gray-900/50 transition-colors"
                    >
                        <div className="flex items-center gap-3 mb-4">
                            <div className="rounded-lg bg-blue-500/10 p-2">
                                <Box className="h-6 w-6 text-blue-400" />
                            </div>
                            <h3 className="text-lg font-semibold text-white">Browse Models</h3>
                        </div>
                        <p className="text-gray-400 text-sm mb-4">
                            Explore available Gemini models with different capabilities and pricing.
                        </p>
                        <span className="inline-flex items-center text-sm text-purple-400 group-hover:text-purple-300">
                            View models <ArrowRight className="ml-1 h-4 w-4" />
                        </span>
                    </Link>

                    <Link
                        to="/developers/api-keys"
                        className="group rounded-xl border border-gray-800 bg-gray-900/30 p-6 hover:bg-gray-900/50 transition-colors"
                    >
                        <div className="flex items-center gap-3 mb-4">
                            <div className="rounded-lg bg-green-500/10 p-2">
                                <Key className="h-6 w-6 text-green-400" />
                            </div>
                            <h3 className="text-lg font-semibold text-white">Create API Key</h3>
                        </div>
                        <p className="text-gray-400 text-sm mb-4">
                            Generate an API key to authenticate your requests.
                        </p>
                        <span className="inline-flex items-center text-sm text-purple-400 group-hover:text-purple-300">
                            Get started <ArrowRight className="ml-1 h-4 w-4" />
                        </span>
                    </Link>

                    <Link
                        to="/docs"
                        className="group rounded-xl border border-gray-800 bg-gray-900/30 p-6 hover:bg-gray-900/50 transition-colors"
                    >
                        <div className="flex items-center gap-3 mb-4">
                            <div className="rounded-lg bg-orange-500/10 p-2">
                                <Code className="h-6 w-6 text-orange-400" />
                            </div>
                            <h3 className="text-lg font-semibold text-white">API Reference</h3>
                        </div>
                        <p className="text-gray-400 text-sm mb-4">
                            Full API documentation with code examples for multiple languages.
                        </p>
                        <span className="inline-flex items-center text-sm text-purple-400 group-hover:text-purple-300">
                            Read docs <ArrowRight className="ml-1 h-4 w-4" />
                        </span>
                    </Link>
                </div>
            </div>

            {/* Features */}
            <div className="mx-auto max-w-6xl px-8 py-16 border-t border-gray-800">
                <h2 className="text-2xl font-bold text-white mb-8">Why MarieCoder?</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div className="rounded-xl border border-gray-800 bg-gray-900/30 p-6">
                        <div className="rounded-lg bg-purple-500/10 w-fit p-2 mb-4">
                            <Zap className="h-5 w-5 text-purple-400" />
                        </div>
                        <h3 className="text-white font-medium mb-2">OpenAI Compatible</h3>
                        <p className="text-gray-400 text-sm">
                            Use existing OpenAI SDKs with minimal code changes.
                        </p>
                    </div>
                    <div className="rounded-xl border border-gray-800 bg-gray-900/30 p-6">
                        <div className="rounded-lg bg-blue-500/10 w-fit p-2 mb-4">
                            <Sparkles className="h-5 w-5 text-blue-400" />
                        </div>
                        <h3 className="text-white font-medium mb-2">Latest Models</h3>
                        <p className="text-gray-400 text-sm">
                            Access Gemini 3 Flash and Pro models via Vertex AI.
                        </p>
                    </div>
                    <div className="rounded-xl border border-gray-800 bg-gray-900/30 p-6">
                        <div className="rounded-lg bg-green-500/10 w-fit p-2 mb-4">
                            <Box className="h-5 w-5 text-green-400" />
                        </div>
                        <h3 className="text-white font-medium mb-2">1M Context</h3>
                        <p className="text-gray-400 text-sm">
                            Handle large documents with 1 million token context window.
                        </p>
                    </div>
                    <div className="rounded-xl border border-gray-800 bg-gray-900/30 p-6">
                        <div className="rounded-lg bg-orange-500/10 w-fit p-2 mb-4">
                            <Code className="h-5 w-5 text-orange-400" />
                        </div>
                        <h3 className="text-white font-medium mb-2">Streaming Support</h3>
                        <p className="text-gray-400 text-sm">
                            Real-time streaming responses for better UX.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}