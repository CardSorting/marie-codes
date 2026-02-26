import { useState } from 'react';
import {
    Terminal,
    Code,
    FileJson,
    Key,
    Zap,
    Layers,
    ShieldCheck,
    Copy,
    Check,
    ArrowRightLeft
} from 'lucide-react';

const SCHEMAS = {
    chatRequest: `{
    "model": "string",
        "messages": [
            {
                "role": "system" | "user" | "assistant",
                "content": "string",
                "name": "string"(optional)
            }
        ],
            "temperature": number(0.0 to 2.0),
                "top_p": number(0.0 to 1.0),
                    "max_tokens": integer,
                        "stream": boolean,
                            "stop": string | array[string],
                                "presence_penalty": number(-2.0 to 2.0),
                                    "frequency_penalty": number(-2.0 to 2.0)
} `,
    chatResponse: `{
    "id": "string",
        "object": "chat.completion",
            "created": integer(unix timestamp),
                "model": "string",
                    "choices": [
                        {
                            "index": integer,
                            "message": {
                                "role": "assistant",
                                "content": "string"
                            },
                            "finish_reason": "stop" | "length" | "content_filter"
                        }
                    ],
                        "usage": {
        "prompt_tokens": integer,
            "completion_tokens": integer,
                "total_tokens": integer
    }
} `
};

interface SpecSectionProps {
    id: string;
    title: string;
    icon: any;
    children: React.ReactNode;
}

function SpecSection({ id, title, icon: Icon, children }: SpecSectionProps) {
    return (
        <section id={id} className="scroll-mt-24 mb-16 last:mb-0">
            <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-gray-900 border border-gray-800">
                    <Icon className="h-5 w-5 text-purple-400" />
                </div>
                <h2 className="text-2xl font-bold text-white">{title}</h2>
            </div>
            {children}
        </section>
    );
}

export function Docs() {
    const [copied, setCopied] = useState<string | null>(null);

    const copy = async (text: string, id: string) => {
        await navigator.clipboard.writeText(text);
        setCopied(id);
        setTimeout(() => setCopied(null), 2000);
    };

    return (
        <div className="space-y-12">
            <div>
                <h1 className="text-4xl font-bold text-white mb-4">API Specification</h1>
                <p className="text-gray-400 text-lg">Technical reference for the MarieCoder OpenAI-Compatible API layer.</p>
            </div>
            <div className="max-w-4xl mx-auto py-8">

                {/* 1. Overview */}
                <SpecSection id="overview" title="Overview" icon={Zap}>
                    <div className="prose prose-invert max-w-none">
                        <p className="text-gray-400 leading-relaxed">
                            MarieCoder provides a semantic translation layer between OpenAI-style requests and Google Vertex AI.
                            It is designed for high-fidelity compatibility, allowing LLMs and automation tools to treat MarieCoder
                            as a drop-in replacement for OpenAI.
                        </p>
                        <div className="mt-6 flex flex-wrap gap-4">
                            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-500/10 border border-green-500/20 text-xs font-medium text-green-400">
                                <ShieldCheck className="h-3.5 w-3.5" />
                                100% Stateless
                            </div>
                            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-xs font-medium text-blue-400">
                                <Layers className="h-3.5 w-3.5" />
                                Streaming Enabled
                            </div>
                        </div>
                    </div>
                </SpecSection>

                {/* 2. Authentication */}
                <SpecSection id="authentication" title="Authentication" icon={Key}>
                    <div className="space-y-4">
                        <p className="text-gray-400 text-sm">
                            Requests are authenticated via a Bearer token in the standard HTTP Authorization header.
                        </p>
                        <div className="group relative">
                            <pre className="bg-gray-950 border border-gray-800 rounded-xl p-4 font-mono text-sm text-gray-300">
                                Authorization: Bearer mc-your-api-key
                            </pre>
                            <button
                                onClick={() => copy('Authorization: Bearer YOUR_API_KEY', 'auth')}
                                className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-lg bg-gray-900 border border-gray-700 text-gray-400 hover:text-white transition-opacity opacity-0 group-hover:opacity-100"
                            >
                                {copied === 'auth' ? <Check className="h-4 w-4 text-green-400" /> : <Copy className="h-4 w-4" />}
                            </button>
                        </div>
                    </div>
                </SpecSection>

                {/* 3. Capability Mapping */}
                <SpecSection id="capability-mapping" title="Capability Mapping" icon={ArrowRightLeft}>
                    <div className="overflow-hidden rounded-xl border border-gray-800 bg-gray-900/30">
                        <table className="w-full text-left text-sm">
                            <thead className="border-b border-gray-800 bg-gray-900/50">
                                <tr>
                                    <th className="px-4 py-3 font-semibold text-white">OpenAI Parameter</th>
                                    <th className="px-4 py-3 font-semibold text-white">Gemini Equivalent</th>
                                    <th className="px-4 py-3 font-semibold text-white">Support</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-800 text-gray-400">
                                <tr>
                                    <td className="px-4 py-4 font-mono text-purple-400">model</td>
                                    <td className="px-4 py-4 italic">Automatic Mapping</td>
                                    <td className="px-4 py-4"><span className="text-green-400">Full</span></td>
                                </tr>
                                <tr>
                                    <td className="px-4 py-4 font-mono text-purple-400">messages[role:system]</td>
                                    <td className="px-4 py-4">system_instruction</td>
                                    <td className="px-4 py-4"><span className="text-green-400">Full</span></td>
                                </tr>
                                <tr>
                                    <td className="px-4 py-4 font-mono text-purple-400">temperature</td>
                                    <td className="px-4 py-4">temperature</td>
                                    <td className="px-4 py-4"><span className="text-green-400">Full</span></td>
                                </tr>
                                <tr>
                                    <td className="px-4 py-4 font-mono text-purple-400">stream</td>
                                    <td className="px-4 py-4">streamGenerateContent</td>
                                    <td className="px-4 py-4"><span className="text-green-400">Full</span></td>
                                </tr>
                                <tr>
                                    <td className="px-4 py-4 font-mono text-purple-400">max_tokens</td>
                                    <td className="px-4 py-4">maxOutputTokens</td>
                                    <td className="px-4 py-4"><span className="text-yellow-400">Partial*</span></td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <p className="mt-4 text-xs text-gray-500 italic">
                        * maxOutputTokens in Gemini is strictly enforced; some OpenAI SDKs may expect flexible windows.
                    </p>
                </SpecSection>

                {/* 4. Chat Completions */}
                <SpecSection id="chat-completions" title="Chat Completions" icon={FileJson}>
                    <div className="space-y-8">
                        <div>
                            <div className="flex items-center gap-2 mb-4">
                                <span className="px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 text-xs font-bold font-mono">POST</span>
                                <code className="text-purple-400 font-mono text-sm">/v1/chat/completions</code>
                            </div>

                            <h4 className="text-white font-semibold mb-3 text-sm italic">Request Schema</h4>
                            <div className="group relative mb-6">
                                <pre className="bg-gray-950 border border-gray-800 rounded-xl p-6 font-mono text-sm text-gray-300">
                                    {SCHEMAS.chatRequest}
                                </pre>
                                <button
                                    onClick={() => copy(SCHEMAS.chatRequest, 'req')}
                                    className="absolute right-3 top-3 p-2 rounded-lg bg-gray-900 border border-gray-700 text-gray-400 hover:text-white transition-opacity opacity-0 group-hover:opacity-100"
                                >
                                    {copied === 'req' ? <Check className="h-4 w-4 text-green-400" /> : <Copy className="h-4 w-4" />}
                                </button>
                            </div>

                            <h4 className="text-white font-semibold mb-3 text-sm italic">Response Schema</h4>
                            <div className="group relative">
                                <pre className="bg-gray-950 border border-gray-800 rounded-xl p-6 font-mono text-sm text-gray-300">
                                    {SCHEMAS.chatResponse}
                                </pre>
                                <button
                                    onClick={() => copy(SCHEMAS.chatResponse, 'res')}
                                    className="absolute right-3 top-3 p-2 rounded-lg bg-gray-900 border border-gray-700 text-gray-400 hover:text-white transition-opacity opacity-0 group-hover:opacity-100"
                                >
                                    {copied === 'res' ? <Check className="h-4 w-4 text-green-400" /> : <Copy className="h-4 w-4" />}
                                </button>
                            </div>
                        </div>
                    </div>
                </SpecSection>

                {/* 5. Supported Models */}
                <SpecSection id="models" title="Supported Models" icon={Terminal}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="p-4 rounded-xl border border-gray-800 bg-gray-900/50">
                            <code className="text-purple-400 block mb-2">gemini-3-flash</code>
                            <p className="text-xs text-gray-400">Optimized for speed and efficiency. Best for simple chat and high-volume tasks.</p>
                        </div>
                        <div className="p-4 rounded-xl border border-gray-800 bg-gray-900/50">
                            <code className="text-purple-400 block mb-2">gemini-3.1-pro</code>
                            <p className="text-xs text-gray-400">High-intelligence model for complex reasoning and large context windows.</p>
                        </div>
                    </div>
                </SpecSection>

                {/* 6. Error Reference */}
                <SpecSection id="errors" title="Error Reference" icon={Code}>
                    <div className="overflow-hidden rounded-xl border border-gray-800 bg-gray-900/30">
                        <table className="w-full text-left text-sm">
                            <thead className="border-b border-gray-800 bg-gray-900/50">
                                <tr>
                                    <th className="px-4 py-3 font-semibold text-white">HTTP Code</th>
                                    <th className="px-4 py-3 font-semibold text-white">Error Type</th>
                                    <th className="px-4 py-3 font-semibold text-white">Resolution</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-800 text-gray-400">
                                <tr>
                                    <td className="px-4 py-4 font-mono text-red-400">401</td>
                                    <td className="px-4 py-4">invalid_api_key</td>
                                    <td className="px-4 py-4">Check Authorization header prefix and token validity.</td>
                                </tr>
                                <tr>
                                    <td className="px-4 py-4 font-mono text-red-400">429</td>
                                    <td className="px-4 py-4">rate_limit_exceeded</td>
                                    <td className="px-4 py-4">Check Vertex AI quota or upgrade your MarieCoder plan.</td>
                                </tr>
                                <tr>
                                    <td className="px-4 py-4 font-mono text-red-400">500</td>
                                    <td className="px-4 py-4">vertex_api_error</td>
                                    <td className="px-4 py-4">Issue with upstream Google Cloud services.</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </SpecSection>

            </div>
        </div>
    );
}