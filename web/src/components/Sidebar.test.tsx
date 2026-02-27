import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import { Sidebar } from './Sidebar';

// More standard Vitest mock for lucide-react
vi.mock('lucide-react', () => {
    return {
        Home: () => <div data-testid="icon-home" />,
        Box: () => <div data-testid="icon-box" />,
        Shield: () => <div data-testid="icon-shield" />,
        FileText: () => <div data-testid="icon-file" />,
        BarChart3: () => <div data-testid="icon-barchart" />,
        Brain: () => <div data-testid="icon-brain" />,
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
        expect(screen.getByText(/Neural Models/i)).toBeInTheDocument();
        expect(screen.getByText(/Interface Docs/i)).toBeInTheDocument();
        expect(screen.getByText(/Neural Keys/i)).toBeInTheDocument();
        expect(screen.getByText(/Neural Flux/i)).toBeInTheDocument();
    });
});
