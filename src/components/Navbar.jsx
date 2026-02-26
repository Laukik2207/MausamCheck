import { NavLink, Link } from 'react-router-dom';
import { CloudRain, Menu } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';
import { useState } from 'react';

export function Navbar() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const navItems = [
        { label: 'Dashboard', path: '/' },
        { label: 'Compare', path: '/compare' },
        { label: 'Insights', path: '/insights' },
        { label: 'About', path: '/about' },
        { label: 'Contact', path: '/contact' },
    ];

    return (
        <header className="sticky top-0 z-50 w-full border-b border-white/10 glass bg-white/40 dark:bg-black/40 backdrop-blur-xl supports-[backdrop-filter]:bg-white/20">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between transition-colors duration-400">
                <Link to="/" className="flex items-center gap-2 group">
                    <div className="p-2 rounded-xl bg-primary/20 text-primary group-hover:scale-105 transition-transform duration-300">
                        <CloudRain className="w-6 h-6" />
                    </div>
                    <span className="font-bold text-xl tracking-tight bg-gradient-to-r from-primary to-blue-500 bg-clip-text text-transparent">
                        MausamCheck
                    </span>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-300">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) =>
                                `transition-colors hover:text-primary ${isActive ? 'text-primary font-bold' : ''
                                }`
                            }
                        >
                            {item.label}
                        </NavLink>
                    ))}
                </nav>

                <div className="flex items-center gap-4">
                    <ThemeToggle />
                    <button
                        className="md:hidden p-2 text-slate-600 dark:text-slate-300"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    >
                        <Menu className="w-6 h-6" />
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <div className="md:hidden p-4 glass bg-white/90 dark:bg-slate-900/90 border-b border-white/10">
                    <nav className="flex flex-col gap-4">
                        {navItems.map((item) => (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                onClick={() => setMobileMenuOpen(false)}
                                className={({ isActive }) =>
                                    `text-sm font-medium transition-colors hover:text-primary ${isActive ? 'text-primary font-bold' : 'text-slate-600 dark:text-slate-300'
                                    }`
                                }
                            >
                                {item.label}
                            </NavLink>
                        ))}
                    </nav>
                </div>
            )}
        </header>
    );
}
