import React, { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../lib/AuthContext';
import { createAPIKey } from '../lib/api';
import { Shield, Cloud, CheckCircle, AlertCircle, Loader2, Brain, Zap, ArrowRight, Lock } from 'lucide-react';

export const CliAuth: React.FC = () => {
    const [searchParams] = useSearchParams();
    const { user, loading: authLoading } = useAuth();
    const [status, setStatus] = useState<'idle' | 'authorizing' | 'success' | 'error'>('idle');
    const [error, setError] = useState<string | null>(null);
    const [generatedKey, setGeneratedKey] = useState<string | null>(null);
    const [copied, setCopied] = useState(false);
    const [showSparkles, setShowSparkles] = useState(false);
    const navigate = useNavigate();

    const callback = searchParams.get('callback');
    const state = searchParams.get('state');
    const challenge = searchParams.get('challenge');

    useEffect(() => {
        if (!authLoading && !user) {
            const currentPath = window.location.pathname + window.location.search;
            sessionStorage.setItem('authRedirect', currentPath);
            navigate('/');
        }
    }, [user, authLoading, navigate]);

    const handleAuthorize = React.useCallback(async () => {
        if (!user || status !== 'idle') return;

        setStatus('authorizing');
        try {
            if (!callback) {
                throw new Error('Missing callback URL');
            }

            const callbackUrl = new URL(callback);
            const isLocalhost =
                callbackUrl.hostname === 'localhost' ||
                callbackUrl.hostname === '127.0.0.1' ||
                callbackUrl.hostname === '[::1]';

            if (!isLocalhost) {
                throw new Error('Security Error: Callback must be to a local address.');
            }

            const token = await user.getIdToken();
            const { key } = await createAPIKey(token, `Neural Link - ${new Date().toLocaleDateString()}`);
            setGeneratedKey(key);

            callbackUrl.searchParams.set('key', key);
            if (state) callbackUrl.searchParams.set('state', state);
            if (challenge) callbackUrl.searchParams.set('challenge', challenge);

            setShowSparkles(true);
            setTimeout(() => {
                try {
                    window.location.href = callbackUrl.toString();
                    setStatus('success');
                } catch (redirErr) {
                    console.warn('Auto-redirect failed, showing manual fallback:', redirErr);
                    setStatus('success');
                }
            }, 1500);
        } catch (err: any) {
            console.error('Handshake failed:', err);
            setError(err.message || 'Failed to authorize Neural Link');
            setStatus('error');
        }
    }, [user, status, callback, state, challenge]);

    useEffect(() => {
        if (!authLoading && user && status === 'idle' && callback) {
            handleAuthorize();
        }
    }, [user, authLoading, status, callback, handleAuthorize]);

    if (authLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#050508]">
                <div className="relative">
                    <div className="absolute inset-0 blur-xl bg-sky-500/20 rounded-full animate-pulse" />
                    <Loader2 className="w-10 h-10 text-sky-500 animate-spin relative" />
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#050508] p-4 font-sans">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,hsla(260,90%,60%,0.05),transparent_50%)]" />

            <div className={`max-w-md w-full glass-panel rounded-3xl p-10 text-center relative transition-all duration-700 ${showSparkles ? 'neural-glow border-sky-500/30' : 'border-white/5'}`}>
                <div className="flex justify-center mb-8 relative">
                    <div className={`p-5 rounded-2xl transition-all duration-500 ${status === 'success' ? 'bg-emerald-500/10' : 'bg-sky-500/10'} ring-1 ring-white/10`}>
                        {status === 'success' ? (
                            <CheckCircle className="w-10 h-10 text-emerald-400 animate-in zoom-in duration-500" />
                        ) : status === 'error' ? (
                            <AlertCircle className="w-10 h-10 text-rose-400" />
                        ) : status === 'authorizing' ? (
                            <Brain className="w-10 h-10 text-purple-400 animate-pulse" />
                        ) : (
                            <Shield className="w-10 h-10 text-sky-400" />
                        )}
                    </div>
                    {showSparkles && (
                        <div className="absolute inset-0 flex items-center justify-center">
                            <Zap className="w-20 h-20 text-sky-400/20 animate-ping" />
                        </div>
                    )}
                </div>

                <div className="space-y-3 mb-10">
                    <h1 className="text-3xl font-bold text-white tracking-tight">
                        {status === 'success' ? 'Neural Link Secured' : 'Connect Neural Link'}
                    </h1>
                    <p className="text-slate-400 text-sm leading-relaxed">
                        {status === 'success'
                            ? "Handshake complete. Your terminal mind is now synchronized with MarieCloud."
                            : "An external terminal is requesting a Neural Handshake. This allows the CLI to manifest your cognitive credits and models."}
                    </p>
                </div>

                {status === 'idle' && (
                    <div className="space-y-4">
                        <button
                            onClick={handleAuthorize}
                            className="w-full py-4 bg-sky-500 hover:bg-sky-400 text-white font-bold rounded-2xl transition-all shadow-[0_0_20px_-5px_rgba(14,165,233,0.5)] active:scale-[0.98] flex items-center justify-center gap-2"
                        >
                            Authorize Handshake
                            <ArrowRight className="w-4 h-4" />
                        </button>
                        <button
                            onClick={() => window.close()}
                            className="w-full py-4 bg-white/5 hover:bg-white/10 text-slate-400 font-bold rounded-2xl transition-all border border-white/5"
                        >
                            Decline Link
                        </button>
                    </div>
                )}

                {status === 'authorizing' && (
                    <div className="py-6 flex flex-col items-center">
                        <div className="flex gap-1 mb-4">
                            {[0, 1, 2].map((i) => (
                                <div key={i} className={`h-1.5 w-1.5 rounded-full bg-sky-500 animate-bounce`} style={{ animationDelay: `${i * 0.15}s` }} />
                            ))}
                        </div>
                        <p className="text-sky-400 font-mono text-[10px] uppercase tracking-[0.3em] font-bold">Synchronizing Digital Soul</p>
                    </div>
                )}

                {status === 'success' && (
                    <div className="pt-6 border-t border-white/5 space-y-6">
                        <div className="flex items-center justify-center gap-2 text-emerald-400 text-xs font-bold uppercase tracking-widest">
                            <Lock className="w-3.5 h-3.5" />
                            Manifestation Verified
                        </div>

                        {generatedKey && (
                            <div className="space-y-3">
                                <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Manual Sync Key (Fallback)</p>
                                <button
                                    onClick={() => {
                                        navigator.clipboard.writeText(generatedKey);
                                        setCopied(true);
                                        setTimeout(() => setCopied(false), 2000);
                                    }}
                                    className="w-full py-3 bg-[#08080c] border border-white/5 hover:border-white/10 text-slate-300 font-mono text-xs rounded-xl transition-all flex items-center justify-center gap-3 active:scale-[0.99]"
                                >
                                    {copied ? (
                                        <>
                                            <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
                                            <span className="text-emerald-500">Key Encrypted & Copied</span>
                                        </>
                                    ) : (
                                        <>
                                            <span className="opacity-70 truncate max-w-[200px]">{generatedKey.slice(0, 12)}...{generatedKey.slice(-8)}</span>
                                            <Zap className="w-3 h-3 text-sky-400" />
                                        </>
                                    )}
                                </button>
                            </div>
                        )}
                        <p className="text-slate-500 text-[10px]">You may now safely return to your terminal.</p>
                    </div>
                )}

                {status === 'error' && (
                    <div className="space-y-6">
                        <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20">
                            <p className="text-rose-400 text-sm font-medium">{error}</p>
                        </div>
                        <button
                            onClick={() => setStatus('idle')}
                            className="text-sky-400 hover:text-sky-300 text-sm font-bold underline decoration-sky-400/30 underline-offset-4"
                        >
                            Retry Handshake
                        </button>
                    </div>
                )}

                <div className="mt-10 pt-8 border-t border-white/5 flex items-center justify-center gap-3 text-slate-600 text-[10px] font-bold uppercase tracking-[0.2em]">
                    <Cloud className="w-3.5 h-3.5" />
                    <span>Neural Link Protocol v1.4</span>
                </div>
            </div>
        </div>
    );
};
