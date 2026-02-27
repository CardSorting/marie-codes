import { useState, useEffect } from 'react';
import { fetchAuditLogs } from '../lib/api';
import type { AuditLog } from '../lib/api';
import { useAuth } from '../lib/AuthContext';

export function AuditFeed() {
    const [logs, setLogs] = useState<AuditLog[]>([]);
    const [loading, setLoading] = useState(true);
    const { token } = useAuth();

    useEffect(() => {
        if (!token) {
            setLoading(false);
            return;
        }

        const loadLogs = async () => {
            try {
                const data = await fetchAuditLogs(token);
                setLogs(data);
            } catch (err) {
                console.error('Failed to load audit logs', err);
            } finally {
                setLoading(false);
            }
        };

        loadLogs();
        const interval = setInterval(loadLogs, 10000); // Polling every 10s
        return () => clearInterval(interval);
    }, [token]);

    if (loading) {
        return (
            <div className="flex flex-col gap-2 animate-pulse">
                <div className="h-2 w-3/4 bg-white/10 rounded" />
                <div className="h-2 w-1/2 bg-white/10 rounded" />
                <div className="h-2 w-2/3 bg-white/10 rounded" />
            </div>
        );
    }

    if (!token || logs.length === 0) {
        return (
            <div className="text-[10px] font-mono text-slate-500 italic">
                {">"} system_idle... <br />
                {">"} awaiting_activity...
            </div>
        );
    }

    return (
        <div className="space-y-2 overflow-hidden max-h-[120px]">
            {logs.slice(0, 5).map((log) => (
                <div key={log.id} className="flex justify-between items-start text-[9px] font-mono leading-tight">
                    <div className="flex flex-col">
                        <span className="text-sky-400">
                            {">"} {log.type.toLowerCase().replace(/_/g, ' ')}
                        </span>
                        {log.metadata?.model && (
                            <span className="text-purple-400/70 ml-2">model: {log.metadata.model}</span>
                        )}
                    </div>
                    <span className="text-slate-500 whitespace-nowrap ml-2">
                        {new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                    </span>
                </div>
            ))}
        </div>
    );
}
