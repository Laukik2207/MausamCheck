import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { Button } from './ui/Button';

export function ThemeToggle() {
    const { theme, toggleTheme } = useTheme();

    return (
        <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            className="rounded-full w-10 h-10 glass bg-white/50 dark:bg-black/20 hover:bg-white/80 dark:hover:bg-black/40 relative overflow-hidden flex items-center justify-center transition-colors duration-300 shadow-sm"
            aria-label="Toggle theme"
        >
            <Sun className="sun-icon absolute h-[1.3rem] w-[1.3rem] text-[#b45309]" /> {/* Darker orange for light mode a11y */}
            <Moon className="moon-icon absolute h-[1.2rem] w-[1.2rem] text-slate-200" />
            <span className="sr-only">Toggle theme</span>
        </Button>
    );
}
