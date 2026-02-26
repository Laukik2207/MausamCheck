import { Sun, Moon } from 'lucide-react';
import { useDarkMode } from '../hooks/useDarkMode';
import { Button } from './ui/Button';

export function ThemeToggle() {
    const { isDarkMode, toggleDarkMode } = useDarkMode();

    return (
        <Button
            variant="ghost"
            size="icon"
            onClick={toggleDarkMode}
            className="rounded-full w-10 h-10 glass hover:bg-white/20 dark:hover:bg-black/20"
            aria-label="Toggle theme"
        >
            {isDarkMode ? (
                <Sun className="h-[1.2rem] w-[1.2rem] text-yellow-400 transition-all" />
            ) : (
                <Moon className="h-[1.2rem] w-[1.2rem] text-slate-700 transition-all" />
            )}
            <span className="sr-only">Toggle theme</span>
        </Button>
    );
}
