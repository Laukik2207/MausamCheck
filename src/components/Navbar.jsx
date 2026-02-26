import { CloudRain } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';

export function Navbar() {
    return (
        <header className="sticky top-0 z-50 w-full border-b border-white/10 glass bg-white/40 dark:bg-black/40 backdrop-blur-xl supports-[backdrop-filter]:bg-white/20">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <div className="p-2 rounded-xl bg-primary/20 text-primary">
                        <CloudRain className="w-6 h-6" />
                    </div>
                    <span className="font-bold text-xl tracking-tight bg-gradient-to-r from-primary to-blue-500 bg-clip-text text-transparent">
                        AirMeteo
                    </span>
                </div>
                <div className="flex items-center gap-4">
                    <ThemeToggle />
                </div>
            </div>
        </header>
    );
}
