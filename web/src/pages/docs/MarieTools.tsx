import { Wrench, Search, Code, ShieldCheck, Zap } from 'lucide-react';

export function MarieTools() {
    return (
        <div className="space-y-16 pb-20">
            <header className="space-y-4">
                <div className="flex items-center gap-3 text-purple-400">
                    <Wrench className="h-6 w-6" />
                    <span className="text-sm font-bold uppercase tracking-widest">Capabilities</span>
                </div>
                <h1 className="text-4xl font-bold text-white tracking-tight">Marie's Toolset</h1>
                <p className="text-gray-400 text-lg max-w-2xl leading-relaxed">
                    A comprehensive guide to the autonomous engineering tools Marie uses to maintain code quality.
                </p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <ToolCategory
                    icon={<Search className="h-5 w-5 text-blue-400" />}
                    title="Discovery"
                    tools={['read_file', 'list_dir', 'grep_search', 'find_files', 'get_folder_structure']}
                    description="Surgical reading and exploration of the physical Garden."
                />
                <ToolCategory
                    icon={<Code className="h-5 w-5 text-green-400" />}
                    title="Intelligence"
                    tools={['get_symbol_definition', 'find_symbol_references', 'list_workspace_symbols', 'trace_data_flow']}
                    description="Compiler-safe navigation via Language Server Protocol."
                />
                <ToolCategory
                    icon={<Zap className="h-5 w-5 text-yellow-400" />}
                    title="Evolution"
                    tools={['semantic_rename', 'semantic_move', 'replace_in_file', 'simulate_edit']}
                    description="Helping the project Bloom or Compost safely."
                />
                <ToolCategory
                    icon={<ShieldCheck className="h-5 w-5 text-red-400" />}
                    title="Governance"
                    tools={['audit_integrity', 'check_ripple', 'predict_ripple', 'get_complexity']}
                    description="Protecting the Downwards Flow Law."
                />
            </div>
        </div>
    );
}

function ToolCategory({ icon, title, tools, description }: any) {
    return (
        <section className="p-8 rounded-2xl border border-gray-800 bg-gray-900/30 space-y-6">
            <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-gray-900 border border-gray-800">
                    {icon}
                </div>
                <h2 className="text-xl font-bold text-white">{title}</h2>
            </div>
            <p className="text-xs text-gray-400 leading-relaxed">{description}</p>
            <div className="flex flex-wrap gap-2">
                {tools.map((tool: string) => (
                    <code key={tool} className="px-2 py-1 rounded bg-black text-[10px] text-purple-400 font-mono border border-gray-800">
                        {tool}
                    </code>
                ))}
            </div>
        </section>
    );
}
