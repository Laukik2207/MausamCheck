import { useState, useEffect, useCallback } from 'react';
import { useGeocode } from '../hooks/useGeocode';
import { useWeather } from '../hooks/useWeather';
import { useAQI } from '../hooks/useAQI';
import { SearchBar } from '../components/SearchBar';
import { CurrentWeather } from '../components/weather/CurrentWeather';
import { ForecastCards } from '../components/weather/ForecastCards';
import { AQIIndicator } from '../components/aqi/AQIIndicator';
import { HealthWarning } from '../components/aqi/HealthWarning';
import { WeatherCharts } from '../components/charts/WeatherCharts';
import { CityMap } from '../components/map/CityMap';
import { Skeleton } from '../components/ui/Skeleton';
import { AlertCircle } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { useLocalStorage } from '../hooks/useLocalStorage';

export function Dashboard({ onCompareClick }) {
    const [city, setCity] = useState(null);
    const [savedCities, setSavedCities] = useLocalStorage('saved_cities', ['London', 'New York', 'Tokyo']);

    const { getCoordinates, loading: geoLoading, error: geoError } = useGeocode();
    const { getWeather, loading: weatherLoading, error: weatherError } = useWeather();
    const { getAQI, loading: aqiLoading, error: aqiError } = useAQI();

    const [weatherData, setWeatherData] = useState(null);
    const [aqiData, setAqiData] = useState(null);
    const [isFetching, setIsFetching] = useState(false);

    const fetchCityData = useCallback(async (cityName) => {
        setIsFetching(true);
        setWeatherData(null);
        setAqiData(null);

        const location = await getCoordinates(cityName);

        if (location) {
            setCity({ name: location.name, fullName: location.fullName, lat: location.lat, lon: location.lon });

            // Save to recent cities if not already there
            setSavedCities(prev => {
                const filtered = prev.filter(c => c.toLowerCase() !== location.name.toLowerCase());
                return [location.name, ...filtered].slice(0, 5); // keep top 5
            });

            const [weather, aqi] = await Promise.all([
                getWeather(location.lat, location.lon),
                getAQI(location.lat, location.lon)
            ]);

            if (weather) setWeatherData(weather);
            if (aqi) setAqiData(aqi);
        }

        setIsFetching(false);
    }, [getCoordinates, getWeather, getAQI, setSavedCities]);

    // Initial load
    useEffect(() => {
        if (!city && savedCities.length > 0) {
            fetchCityData(savedCities[0]);
        } else if (!city) {
            fetchCityData('London'); // Default fallback
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const handleSearch = useCallback((query) => {
        fetchCityData(query);
    }, [fetchCityData]);

    const isLoading = geoLoading || weatherLoading || aqiLoading || isFetching;
    const hasError = geoError || weatherError || aqiError;

    return (
        <div className="container mx-auto px-4 py-8 max-w-7xl animate-in fade-in duration-500">
            <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-8">
                <div className="w-full md:w-1/2 lg:w-1/3">
                    <SearchBar onSearch={handleSearch} loading={geoLoading} />
                </div>

                <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-hide">
                    <span className="text-sm text-muted-foreground whitespace-nowrap hidden md:inline">Recent:</span>
                    {savedCities.map(c => (
                        <Button
                            key={c}
                            variant="outline"
                            size="sm"
                            className="rounded-full whitespace-nowrap bg-white/5 dark:bg-black/20"
                            onClick={() => fetchCityData(c)}
                            disabled={isLoading}
                        >
                            {c}
                        </Button>
                    ))}
                    <Button
                        variant="default"
                        size="sm"
                        onClick={onCompareClick}
                        className="rounded-full ml-auto md:ml-4 whitespace-nowrap bg-gradient-to-r from-blue-600 to-indigo-600 text-white border-0"
                    >
                        Compare Cities
                    </Button>
                </div>
            </div>

            {hasError && (
                <div className="p-4 mb-8 bg-destructive/10 border border-destructive/20 rounded-xl flex items-center gap-3 text-destructive">
                    <AlertCircle className="w-5 h-5" />
                    <p>{geoError || weatherError || aqiError}</p>
                </div>
            )}

            {isLoading && !weatherData && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2 space-y-6">
                        <Skeleton className="h-64 w-full rounded-xl" />
                        <Skeleton className="h-40 w-full rounded-xl" />
                        <Skeleton className="h-80 w-full rounded-xl" />
                    </div>
                    <div className="space-y-6">
                        <Skeleton className="h-40 w-full rounded-xl" />
                        <Skeleton className="h-[400px] w-full rounded-xl" />
                        <Skeleton className="h-[300px] w-full rounded-xl" />
                    </div>
                </div>
            )}

            {!isLoading && weatherData && aqiData && city && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Main Content Column */}
                    <div className="lg:col-span-2 space-y-6">
                        <CurrentWeather data={weatherData.current} />
                        <AQIIndicator data={aqiData} />
                        <WeatherCharts weatherData={weatherData} aqiData={aqiData} />

                        {/* Show Map only on mobile in this column, generally visible on Desktop right column */}
                        <div className="block lg:hidden">
                            <CityMap lat={city.lat} lon={city.lon} city={city.name} aqiData={aqiData} />
                        </div>
                    </div>

                    {/* Sidebar Column */}
                    <div className="space-y-6">
                        <HealthWarning data={aqiData} />
                        <ForecastCards data={weatherData.forecast} />
                        <div className="hidden lg:block">
                            <CityMap lat={city.lat} lon={city.lon} city={city.name} aqiData={aqiData} />
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
