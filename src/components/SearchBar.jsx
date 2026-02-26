import { useState, useEffect } from 'react';
import { Search, Loader2 } from 'lucide-react';
import { useDebounce } from '../hooks/useDebounce';
import { Input } from './ui/Input';
import { Button } from './ui/Button';

export function SearchBar({ onSearch, loading }) {
    const [query, setQuery] = useState('');
    const debouncedQuery = useDebounce(query, 500);

    useEffect(() => {
        if (debouncedQuery.trim()) {
            onSearch(debouncedQuery);
        }
    }, [debouncedQuery, onSearch]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (query.trim()) {
            onSearch(query);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="relative w-full max-w-md mx-auto">
            <div className="relative flex items-center">
                <Input
                    type="text"
                    placeholder="Search for a city..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    className="w-full pr-12 h-12 text-lg rounded-full glass bg-opacity-50 dark:bg-opacity-20 focus-visible:ring-primary/50"
                />
                <Button
                    type="submit"
                    variant="ghost"
                    size="icon"
                    className="absolute right-1 hover:bg-transparent"
                >
                    {loading ? (
                        <Loader2 className="w-5 h-5 text-muted-foreground animate-spin" />
                    ) : (
                        <Search className="w-5 h-5 text-muted-foreground" />
                    )}
                </Button>
            </div>
        </form>
    );
}
