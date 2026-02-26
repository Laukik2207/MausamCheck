import { Link } from 'react-router-dom';
import { Activity, Github, Map } from 'lucide-react';

export function Footer() {
    return (
        <footer className="mt-auto py-8 border-t border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 backdrop-blur-md">
            <div className="container mx-auto px-4 max-w-7xl flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                    <Activity className="h-5 w-5 text-primary" />
                    <span className="font-semibold text-slate-800 dark:text-slate-100">MausamCheck</span>
                </div>

                <div className="flex items-center gap-6 text-sm text-slate-600 dark:text-slate-400">
                    <Link to="/" className="hover:text-primary transition-colors">Home</Link>
                    <Link to="/compare" className="hover:text-primary transition-colors">Compare</Link>
                    <Link to="/insights" className="hover:text-primary transition-colors">Insights</Link>
                    <Link to="/about" className="hover:text-primary transition-colors">About</Link>
                    <Link to="/contact" className="hover:text-primary transition-colors">Contact</Link>
                </div>

                <div className="text-sm text-slate-500 dark:text-slate-500 flex items-center gap-2">
                    <span>&copy; {new Date().getFullYear()}</span>
                    <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors">
                        <Github className="h-4 w-4" />
                    </a>
                </div>
            </div>
        </footer>
    );
}
