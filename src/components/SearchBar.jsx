import { useState, useEffect, useRef, memo } from 'react';
import { Search, Loader2 } from 'lucide-react';
import { useDebounce } from '../hooks/useDebounce';
import { Input } from './ui/Input';
import { Button } from './ui/Button';

function SearchBarBase({ onSearch, loading, initialValue = '' }) {
    const [query, setQuery] = useState(initialValue);
    const debouncedQuery = useDebounce(query, 500);
    const onSearchRef = useRef(onSearch);

    // Keep ref fresh without triggering effects
    useEffect(() => {
        onSearchRef.current = onSearch;
    }, [onSearch]);

    // Update query if initialValue changes externally
    useEffect(() => {
        setQuery(initialValue);
    }, [initialValue]);

    useEffect(() => {
        if (debouncedQuery.trim() && debouncedQuery !== initialValue) {
            onSearchRef.current(debouncedQuery);
        }
    }, [debouncedQuery, initialValue]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (query.trim()) {
            onSearch(query);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="relative w-full max-w-md mx-auto group">
            <div className="relative flex items-center">
                <Input
                    type="text"
                    placeholder="Search for a city..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    className="w-full pr-12 h-14 text-lg text-text-primary rounded-full bg-white dark:bg-slate-900/80 focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:border-primary shadow-sm transition-all duration-300 group-hover:shadow-md border border-slate-200 dark:border-white/10 placeholder:text-text-muted outline-none"
                />
                <Button
                    type="submit"
                    variant="ghost"
                    size="icon"
                    className="absolute right-2 rounded-full w-10 h-10 hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
                    aria-label="Search"
                >
                    {loading ? (
                        <Loader2 className="w-5 h-5 text-primary animate-spin" />
                    ) : (
                        <Search className="w-5 h-5 text-text-muted group-hover:text-primary transition-colors" />
                    )}
                </Button>
            </div>
        </form>
    );
}

export const SearchBar = memo(SearchBarBase);
