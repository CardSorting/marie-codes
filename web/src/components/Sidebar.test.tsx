import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import React from 'react';

// More standard Vitest mock for lucide-react
vi.mock('lucide-react', () => {
    return {
        Home: () => <div data-testid="icon-home" />,
        Box: () => <div data-testid="icon-box" />,
        Key: () => <div data-testid="icon-key" />,
        FileText: () => <div data-testid="icon-file" />,
        BarChart3: () => <div data-testid="icon-barchart" />,
        Zap: () => <div data-testid="icon-zap" />,
        LogIn: () => <div data-testid="icon-login" />,
        LogOut: () => <div data-testid="icon-logout" />,
        User: () => <div data-testid="icon-user" />,
    };
});

// Mock AuthContext
vi.mock('../lib/AuthContext', () => ({
    useAuth: () => ({
        user: null,
        loading: false,
        signIn: vi.fn(),
        signOut: vi.fn(),
    }),
}));

describe('Sidebar Component', () => {
    it('renders the application name', () => {
        render(
            <MemoryRouter>
                <Sidebar />
            </MemoryRouter>
        );

        // Check for "MarieCoder" (it appears in logo and footer)
        const brandElements = screen.getAllByText(/MarieCoder/i);
        expect(brandElements.length).toBeGreaterThan(0);
        expect(brandElements[0]).toBeInTheDocument();
    });

    it('contains navigation links', () => {
        render(
            <MemoryRouter>
                <Sidebar />
            </MemoryRouter>
        );

        expect(screen.getByText(/Home/i)).toBeInTheDocument();
        expect(screen.getByText(/Models/i)).toBeInTheDocument();
        expect(screen.getByText(/Documentation/i)).toBeInTheDocument();
        expect(screen.getByText(/API Keys/i)).toBeInTheDocument();
    });
});
