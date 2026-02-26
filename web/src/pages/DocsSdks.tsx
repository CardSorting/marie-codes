import { useState } from 'react';
import { Copy, Check, Settings } from 'lucide-react';

type Language = 'python' | 'nodejs' | 'curl';

interface StepProps {
    number: number;
    title: string;
    description: string;
    children: React.ReactNode;
}

function Step({ number, title, description, children }: StepProps) {
    return (
        <div className="relative pl-12 pb-12 last:pb-0">
            {/* Connector Line */}
            <div className="absolute left-[19px] top-10 bottom-0 w-px bg-gray-800 last:hidden" />

            {/* Step Number Circle */}
            <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-full border border-gray-800 bg-gray-900 text-sm font-bold text-purple-400 shadow-sm shadow-purple-500/10">
                {number}
            </div>

            <div className="space-y-4">
                <div>
                    <h4 className="text-lg font-bold text-white">{title}</h4>
                    <p className="text-sm text-gray-400 leading-relaxed">{description}</p>
                </div>
                {children}
            </div>
        </div>
    );
}

interface CodeSectionProps {
    code: string;
    highlightedLines?: number[];
    language?: string;
}

function CodeSection({ code, highlightedLines = [] }: CodeSectionProps) {
    const [copied, setCopied] = useState(false);

    const copy = async () => {
        await navigator.clipboard.writeText(code);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="group relative">
            <div className="absolute right-3 top-3 z-10">
                <button
                    onClick={copy}
                    className="p-2 rounded-lg bg-gray-900 border border-gray-700 text-gray-400 hover:text-white hover:border-purple-500/50 transition-all opacity-0 group-hover:opacity-100"
                >
                    {copied ? <Check className="h-4 w-4 text-green-400" /> : <Copy className="h-4 w-4" />}
                </button>
            </div>
            <pre className="bg-gray-950 border border-gray-800 rounded-xl p-6 font-mono text-sm overflow-x-auto leading-relaxed">
                <code className="block">
                    {code.split('\n').map((line, i) => {
                        const isHighlighted = highlightedLines.includes(i + 1);
                        return (
                            <div
                                key={i}
                                className={`${isHighlighted ? 'bg-purple-500/10 -mx-6 px-6 border-l-2 border-purple-500 py-1 my-1' : ''}`}
                            >
                                <span className={isHighlighted ? 'text-purple-300' : 'text-gray-300'}>
                                    {line || '\n'}
                                </span>
                            </div>
                        );
                    })}
                </code>
            </pre>
        </div>
    );
}

export function DocsSdks() {
    const [activeTab, setActiveTab] = useState<Language>('python');

    const content = {
        python: {
            install: 'pip install openai',
            configure: `from openai import OpenAI

client = OpenAI(
  base_url="https://api.mariecoder.com/v1",
  api_key="YOUR_MARIECODER_API_KEY"
)`,
            run: `response = client.chat.completions.create(
  model="gemini-3-flash",
  messages=[
    {"role": "user", "content": "Hello Marie, what's new?"}
  ]
)

print(response.choices[0].message.content)`,
            highlights: [4, 5]
        },
        nodejs: {
            install: 'npm install openai',
            configure: `import OpenAI from 'openai';

const openai = new OpenAI({
  baseURL: 'https://api.mariecoder.com/v1',
  apiKey: 'YOUR_MARIECODER_API_KEY',
});`,
            run: `const completion = await openai.chat.completions.create({
  model: 'gemini-3-flash',
  messages: [
    { role: 'user', content: 'What are the benefits of Vertex AI?' }
  ],
});

console.log(completion.choices[0].message.content);`,
            highlights: [4, 5]
        },
        curl: {
            install: '# No installation required. Standard on most systems.',
            configure: `export MARIECODER_API_KEY="your_api_key_here"
export MARIECODER_BASE_URL="https://api.mariecoder.com/v1"`,
            run: `curl $MARIECODER_BASE_URL/chat/completions \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer $MARIECODER_API_KEY" \\
  -d '{
    "model": "gemini-3-flash",
    "messages": [{"role": "user", "content": "Howdy!"}]
  }'`,
            highlights: [1, 2]
        }
    };

    const tabs: { id: Language; label: string; icon: string }[] = [
        { id: 'python', label: 'Python', icon: '🐍' },
        { id: 'nodejs', label: 'Node.js', icon: '🟢' },
        { id: 'curl', label: 'cURL', icon: '🐚' }
    ];

    return (
        <div className="space-y-12">
            <div>
                <h1 className="text-4xl font-bold text-white mb-4">SDKs & Libraries</h1>
                <p className="text-gray-400 text-lg">Start building in minutes. MarieCoder works seamlessly with the tools you already know.</p>
            </div>
            <div className="max-w-4xl mx-auto py-8">
                {/* Tab Navigation */}
                <div className="flex p-1 bg-gray-900 border border-gray-800 rounded-2xl mb-12">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-medium transition-all duration-200 ${activeTab === tab.id
                                ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/20'
                                : 'text-gray-400 hover:text-white hover:bg-gray-800'
                                }`}
                        >
                            <span>{tab.icon}</span>
                            {tab.label}
                        </button>
                    ))}
                </div>

                {/* 3-Step Guide */}
                <div className="bg-gray-900/40 border border-gray-800 rounded-3xl p-8 md:p-12">
                    <Step
                        number={1}
                        title="Install the SDK"
                        description="Install the official OpenAI package using your package manager."
                    >
                        <div className="group relative">
                            <pre className="bg-gray-950 border border-gray-800 rounded-xl p-4 font-mono text-sm text-purple-300">
                                {content[activeTab].install}
                            </pre>
                        </div>
                    </Step>

                    <Step
                        number={2}
                        title="Configure your Client"
                        description="Initialize the client with your MarieCoder API key and our base URL."
                    >
                        <CodeSection
                            code={content[activeTab].configure}
                            highlightedLines={content[activeTab].highlights}
                        />
                    </Step>

                    <Step
                        number={3}
                        title="Run your first request"
                        description="Send a message to Gemini and get a response."
                    >
                        <CodeSection code={content[activeTab].run} />
                    </Step>
                </div>

                {/* Info Box */}
                <div className="mt-12 flex items-start gap-4 p-6 rounded-2xl bg-blue-500/5 border border-blue-500/10">
                    <Settings className="h-6 w-6 text-blue-400 shrink-0 mt-1" />
                    <div>
                        <h4 className="text-white font-bold mb-1">Looking for other languages?</h4>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            Since MarieCoder follows the OpenAI specification, any community-maintained OpenAI library will work. Just look for a way to override the <code className="text-blue-300">baseURL</code> or <code className="text-blue-300">base_url</code> in your library of choice.
                        </p>
                    </div>
                </div>

                <div className="mt-12 text-center">
                    <p className="text-gray-500 text-xs">
                        Need help? Check out our <a href="/support" className="text-purple-400 hover:underline">Support Center</a> or read the <a href="/docs/api" className="text-purple-400 hover:underline">API Reference</a>.
                    </p>
                </div>
            </div>
        </div>
    );
}
