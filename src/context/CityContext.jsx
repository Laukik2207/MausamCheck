import { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';

const CityContext = createContext();

export function CityProvider({ children }) {
    // Global city states
    const [currentCity, setCurrentCity] = useState({
        name: 'London',
        lat: 51.5074,
        lon: -0.1278
    });

    const [compareCity, setCompareCity] = useState(null);

    const [favorites, setFavorites] = useState(() => {
        if (typeof window !== 'undefined') {
            const stored = localStorage.getItem('mausam-favorites');
            return stored ? JSON.parse(stored) : [];
        }
        return [];
    });

    const [recentSearches, setRecentSearches] = useState(() => {
        if (typeof window !== 'undefined') {
            const stored = localStorage.getItem('mausam-recent');
            return stored ? JSON.parse(stored) : [];
        }
        return [];
    });

    // Save changes
    useEffect(() => {
        localStorage.setItem('mausam-favorites', JSON.stringify(favorites));
    }, [favorites]);

    useEffect(() => {
        localStorage.setItem('mausam-recent', JSON.stringify(recentSearches));
    }, [recentSearches]);

    const addFavorite = useCallback((city) => {
        setFavorites(prev => {
            if (!prev.some(f => f.name === city.name)) {
                return [...prev, city];
            }
            return prev;
        });
    }, []);

    const removeFavorite = useCallback((cityName) => {
        setFavorites(prev => prev.filter(f => f.name !== cityName));
    }, []);

    const addRecentSearch = useCallback((city) => {
        setRecentSearches(prev => {
            const filtered = prev.filter(c => c.name !== city.name);
            return [city, ...filtered].slice(0, 5); // keep last 5
        });
    }, []);

    const contextValue = useMemo(() => ({
        currentCity, setCurrentCity,
        compareCity, setCompareCity,
        favorites, addFavorite, removeFavorite,
        recentSearches, addRecentSearch
    }), [currentCity, compareCity, favorites, recentSearches, addFavorite, removeFavorite, addRecentSearch]);

    return (
        <CityContext.Provider value={contextValue}>
            {children}
        </CityContext.Provider>
    );
}

export function useCity() {
    const context = useContext(CityContext);
    if (context === undefined) {
        throw new Error('useCity must be used within a CityProvider');
    }
    return context;
}
