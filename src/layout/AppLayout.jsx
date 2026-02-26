import { Outlet } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';

export function AppLayout() {
    return (
        <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-1 container mx-auto px-4 py-8 max-w-7xl animate-in fade-in duration-500">
                <Outlet />
            </main>
            <Footer />
        </div>
    );
}
