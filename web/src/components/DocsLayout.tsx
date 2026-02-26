import { Outlet } from 'react-router-dom';
import { DocsSidebar } from './DocsSidebar';

export function DocsLayout() {
    return (
        <div className="mx-auto max-w-6xl px-8 py-12">
            <div className="lg:flex gap-12">
                <DocsSidebar />
                <div className="flex-1 min-w-0">
                    <Outlet />
                </div>
            </div>
        </div>
    );
}
