import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';
import { Button } from '../components/ui/Button';

export function NotFound() {
    return (
        <div className="flex flex-col items-center justify-center min-h-[70vh] text-center space-y-6 animate-in fade-in duration-500">
            <div className="relative">
                <h1 className="text-9xl font-black text-slate-900 dark:text-slate-200/50">404</h1>
                <div className="absolute inset-0 flex items-center justify-center mix-blend-overlay dark:mix-blend-normal">
                    <span className="text-3xl font-bold bg-gradient-to-r from-primary to-purple-500 bg-clip-text text-transparent transform -rotate-12">
                        Lost in the clouds
                    </span>
                </div>
            </div>

            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-md">
                We couldn't find the page you're looking for. The weather here is unpredictable.
            </p>

            <Button asChild size="lg" className="mt-8 rounded-full">
                <Link to="/" className="flex items-center gap-2">
                    <Home className="w-5 h-5" />
                    Back to Dashboard
                </Link>
            </Button>
        </div>
    );
}
