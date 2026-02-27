import React, { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../lib/AuthContext';
import { createAPIKey } from '../lib/api';
import { Shield, Cloud, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';

export const CliAuth: React.FC = () => {
    const [searchParams] = useSearchParams();
    const { user, loading: authLoading } = useAuth();
    const [status, setStatus] = useState<'idle' | 'authorizing' | 'success' | 'error'>('idle');
    const [error, setError] = useState<string | null>(null);
    const [generatedKey, setGeneratedKey] = useState<string | null>(null);
    const [copied, setCopied] = useState(false);
    const navigate = useNavigate();

    const callback = searchParams.get('callback');
    const state = searchParams.get('state');
    const challenge = searchParams.get('challenge');

    useEffect(() => {
        if (!authLoading && !user) {
            // Store target URL to return after login
            const currentPath = window.location.pathname + window.location.search;
            sessionStorage.setItem('authRedirect', currentPath);
            navigate('/'); // Redirect to home/login
        }
    }, [user, authLoading, navigate]);

    const handleAuthorize = React.useCallback(async () => {
        if (!user || status !== 'idle') return;

        setStatus('authorizing');
        try {
            // 1. Validate Callback URL security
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
            const { key } = await createAPIKey(token, `CLI Handshake - ${new Date().toLocaleDateString()}`);
            setGeneratedKey(key);

            // 2. Propagate State, Key, and Challenge
            callbackUrl.searchParams.set('key', key);
            if (state) callbackUrl.searchParams.set('state', state);
            if (challenge) callbackUrl.searchParams.set('challenge', challenge);

            // 3. Attempt secure redirect to local handshake server
            try {
                window.location.href = callbackUrl.toString();
                setStatus('success');
            } catch (redirErr) {
                console.warn('Auto-redirect failed, showing manual fallback:', redirErr);
                setStatus('success'); // Still show success card with manual fallback
            }
        } catch (err: any) {
            console.error('Handshake failed:', err);
            setError(err.message || 'Failed to authorize CLI');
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
            <div className="min-h-screen flex items-center justify-center bg-slate-950">
                <Loader2 className="w-8 h-8 text-sky-500 animate-spin" />
            </div>
        );
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-950 p-4">
            <div className="max-w-md w-full bg-slate-900/50 border border-slate-800 rounded-2xl p-8 text-center backdrop-blur-xl">
                <div className="flex justify-center mb-6">
                    <div className="p-4 bg-sky-500/10 rounded-full">
                        <Shield className="w-12 h-12 text-sky-400" />
                    </div>
                </div>

                <h1 className="text-3xl font-bold text-white mb-2">Connect Marie CLI</h1>
                <p className="text-slate-400 mb-8">
                    An external terminal application is requesting access to your MarieCoder account.
                    This will allow the CLI to use your credits and models.
                </p>

                {status === 'idle' && (
                    <div className="flex flex-col gap-3">
                        <button
                            onClick={handleAuthorize}
                            className="w-full py-3 bg-sky-500 hover:bg-sky-400 text-white font-semibold rounded-xl transition-all shadow-lg shadow-sky-500/20"
                        >
                            Authorize Access
                        </button>
                        <button
                            onClick={() => window.close()}
                            className="w-full py-3 bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold rounded-xl transition-all"
                        >
                            Cancel
                        </button>
                    </div>
                )}

                {status === 'authorizing' && (
                    <div className="py-4 flex flex-col items-center">
                        <Loader2 className="w-6 h-6 text-sky-500 animate-spin mb-3" />
                        <p className="text-slate-400 text-sm">Securing digital handshake...</p>
                    </div>
                )}

                {status === 'success' && (
                    <div className="py-4 flex flex-col items-center">
                        <CheckCircle className="w-12 h-12 text-emerald-500 mb-3" />
                        <h2 className="text-xl font-semibold text-emerald-500 mb-1">Neural Link Secured</h2>
                        <p className="text-slate-400 text-sm mb-6">Handshake complete. You can return to terminal.</p>

                        {generatedKey && (
                            <div className="w-full pt-4 border-t border-slate-800">
                                <p className="text-xs text-slate-500 mb-3 uppercase tracking-wider font-bold">Fallback Authorization</p>
                                <button
                                    onClick={() => {
                                        navigator.clipboard.writeText(generatedKey);
                                        setCopied(true);
                                        setTimeout(() => setCopied(false), 2000);
                                    }}
                                    className="w-full py-2 bg-slate-800 border border-slate-700 hover:bg-slate-700 text-slate-300 text-xs font-mono rounded-lg transition-all flex items-center justify-center gap-2"
                                >
                                    {copied ? (
                                        <>
                                            <CheckCircle className="w-3 h-3 text-emerald-500" />
                                            <span>Key Copied!</span>
                                        </>
                                    ) : (
                                        <>
                                            <span>Copy Manual Key</span>
                                            <span className="opacity-50 text-[10px]">(If redirect failed)</span>
                                        </>
                                    )}
                                </button>
                            </div>
                        )}
                    </div>
                )}

                {status === 'error' && (
                    <div className="py-4 flex flex-col items-center">
                        <AlertCircle className="w-12 h-12 text-rose-500 mb-3" />
                        <p className="text-rose-400 text-sm mb-4">{error}</p>
                        <button
                            onClick={() => setStatus('idle')}
                            className="text-sky-400 hover:text-sky-300 text-sm font-medium"
                        >
                            Try again
                        </button>
                    </div>
                )}

                <div className="mt-8 pt-6 border-t border-slate-800 flex items-center justify-center gap-2 text-slate-500 text-xs">
                    <Cloud className="w-4 h-4" />
                    <span>MarieCloud Secure Handshake</span>
                </div>
            </div>
        </div>
    );
};
