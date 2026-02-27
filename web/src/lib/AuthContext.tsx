import { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { User } from 'firebase/auth';
import { auth, signInWithGoogle, signOutUser, subscribeToAuthChanges } from './firebase';

interface AuthContextType {
    user: User | null;
    token: string | null;
    loading: boolean;
    error: Error | null;
    signIn: () => Promise<void>;
    signOut: () => Promise<void>;
    getIdToken: () => Promise<string | null>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [token, setToken] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<Error | null>(null);

    useEffect(() => {
        const unsubscribe = subscribeToAuthChanges(async (user) => {
            setUser(user);
            if (user) {
                const token = await user.getIdToken();
                setToken(token);
            } else {
                setToken(null);
            }
            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

    const signIn = async () => {
        setError(null);
        setLoading(true);
        try {
            await signInWithGoogle();
        } catch (err) {
            setError(err instanceof Error ? err : new Error('Sign in failed'));
            setLoading(false);
        }
    };

    const signOut = async () => {
        setError(null);
        try {
            await signOutUser();
        } catch (err) {
            setError(err instanceof Error ? err : new Error('Sign out failed'));
        }
    };

    const getIdToken = async (): Promise<string | null> => {
        if (!auth.currentUser) return null;
        return auth.currentUser.getIdToken();
    };

    return (
        <AuthContext.Provider value={{ user, token, loading, error, signIn, signOut, getIdToken }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}