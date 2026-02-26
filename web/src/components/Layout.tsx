import { Outlet, useLocation } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Footer } from './Footer';

export function Layout() {
    const location = useLocation();
    const isDocsPage = location.pathname.startsWith('/docs');

    return (
        <div className="min-h-screen bg-gray-950">
            <Sidebar isCollapsed={isDocsPage} />
            <main className={`min-h-screen flex flex-col transition-all duration-300 ${isDocsPage ? 'ml-20' : 'ml-64'}`}>
                <div className="flex-1">
                    <Outlet />
                </div>
                <Footer />
            </main>
        </div>
    );
}