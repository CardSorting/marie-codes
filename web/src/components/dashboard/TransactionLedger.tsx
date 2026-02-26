import { ArrowUpRight, ArrowDownLeft } from 'lucide-react';
import type { UsageStats } from '../../lib/api';

interface TransactionLedgerProps {
    ledger: UsageStats['ledger'];
}

export function TransactionLedger({ ledger }: TransactionLedgerProps) {
    return (
        <div className="rounded-2xl border border-gray-800 bg-gray-900/30 p-8">
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-bold text-white">Recent Transactions</h3>
                <button className="text-xs text-purple-400 hover:text-purple-300 font-medium">Full Ledger</button>
            </div>
            <div className="space-y-3">
                {ledger.recentTransactions.map((tx, i) => (
                    <div key={i} className="flex justify-between items-center p-4 rounded-xl bg-gray-800/20 hover:bg-gray-800/40 transition-all border border-gray-800/50 group">
                        <div className="flex items-center gap-4">
                            <div className={`p-2 rounded-lg ${tx.amount < 0 ? 'bg-red-500/10 text-red-400' : 'bg-green-500/10 text-green-400'}`}>
                                {tx.amount < 0 ? <ArrowDownLeft className="h-4 w-4" /> : <ArrowUpRight className="h-4 w-4" />}
                            </div>
                            <div>
                                <div className="flex items-center gap-2">
                                    <p className="text-sm font-bold text-white uppercase tracking-tight">{tx.type}</p>
                                    {(tx as any).metadata?.model && (
                                        <span className="px-1.5 py-0.5 rounded text-[10px] bg-white/5 text-gray-400 border border-white/5">
                                            {(tx as any).metadata.model}
                                        </span>
                                    )}
                                </div>
                                <p className="text-[11px] text-gray-500">
                                    {new Date(tx.timestamp).toLocaleString([], {
                                        month: 'short',
                                        day: 'numeric',
                                        hour: '2-digit',
                                        minute: '2-digit'
                                    })}
                                </p>
                            </div>
                        </div>
                        <span className={`text-sm font-mono font-bold ${tx.amount < 0 ? 'text-red-400' : 'text-green-400'}`}>
                            {tx.amount > 0 ? '+' : ''}{tx.amount.toLocaleString()}
                        </span>
                    </div>
                ))}
                {ledger.recentTransactions.length === 0 && (
                    <p className="text-gray-500 text-sm text-center py-8">No transactions found.</p>
                )}
            </div>
        </div>
    );
}
