import { useState, useEffect, useCallback, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGeocode } from '../hooks/useGeocode';
import { useWeather } from '../hooks/useWeather';
import { useAQI } from '../hooks/useAQI';
import { useCity } from '../context/CityContext';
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

export function Dashboard() {
    const navigate = useNavigate();
    const { currentCity: city, setCurrentCity, recentSearches, addRecentSearch } = useCity();

    const { getCoordinates, loading: geoLoading, error: geoError } = useGeocode();
    const { getWeather, loading: weatherLoading, error: weatherError } = useWeather();
    const { getAQI, loading: aqiLoading, error: aqiError } = useAQI();

    const [weatherData, setWeatherData] = useState(null);
    const [aqiData, setAqiData] = useState(null);
    const [isFetching, setIsFetching] = useState(false);

    // Store abort controller to cancel previous requests
    const abortControllerRef = useRef(null);

    const fetchCityData = useCallback(async (locationToFetch) => {
        // Cancel any pending request
        if (abortControllerRef.current) {
            abortControllerRef.current.abort();
        }

        // Create new controller for this request
        const currentController = new AbortController();
        abortControllerRef.current = currentController;
        const signal = currentController.signal;

        setIsFetching(true);
        // Do not clear existing data immediately to avoid UI flashing while new data loads
        // setWeatherData(null);
        // setAqiData(null);

        try {
            let location = locationToFetch;
            if (typeof locationToFetch === 'string') {
                location = await getCoordinates(locationToFetch, signal);
            }

            // check if aborted during geocoding
            if (signal.aborted) return;

            if (location) {
                const newCityObj = { name: location.name, lat: location.lat, lon: location.lon };
                setCurrentCity(newCityObj);
                addRecentSearch(newCityObj);

                const [weather, aqi] = await Promise.all([
                    getWeather(location.lat, location.lon, signal),
                    getAQI(location.lat, location.lon, signal)
                ]);

                // check if aborted during weather data fetch
                if (signal.aborted) return;

                if (weather) setWeatherData(weather);
                if (aqi) setAqiData(aqi);
            }
        } catch (error) {
            console.error("Fetch city data error:", error);
        } finally {
            if (!signal.aborted) {
                setIsFetching(false);
            }
        }
    }, [getCoordinates, getWeather, getAQI, setCurrentCity, addRecentSearch]);

    // Initial load
    useEffect(() => {
        if (!weatherData && city) {
            fetchCityData(city);
        }

        return () => {
            if (abortControllerRef.current) {
                abortControllerRef.current.abort();
            }
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const handleSearch = useCallback((query) => {
        fetchCityData(query);
    }, [fetchCityData]);

    const isLoading = geoLoading || weatherLoading || aqiLoading || isFetching;
    const hasError = geoError || weatherError || aqiError;

    return (
        <div className="animate-in fade-in duration-700">
            {/* Search Header Area */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10 mt-6 bg-white/10 dark:bg-black/20 p-6 rounded-3xl glass shadow-lg border-white/20">
                <div className="w-full md:w-1/2 lg:w-2/5">
                    <SearchBar onSearch={handleSearch} loading={geoLoading} />
                </div>

                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 w-full md:w-auto">
                    <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0 scrollbar-hide max-w-[60vw] sm:max-w-md">
                        <span className="text-sm font-semibold text-text-muted whitespace-nowrap hidden sm:inline">Recent:</span>
                        {recentSearches.map((c, i) => (
                            <Button
                                key={`${c.name}-${i}`}
                                variant="outline"
                                size="sm"
                                className="rounded-full whitespace-nowrap glass hover:bg-white/20 dark:hover:bg-white/10 transition-colors border-white/20 text-text-primary"
                                onClick={() => fetchCityData(c)}
                                disabled={isLoading}
                            >
                                {c.name}
                            </Button>
                        ))}
                    </div>

                    <Button
                        variant="default"
                        size="sm"
                        onClick={() => navigate('/compare')}
                        className="rounded-full w-full sm:w-auto whitespace-nowrap bg-gradient-to-r from-primary to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white border-0 transition-all shadow-md group mt-2 sm:mt-0"
                    >
                        Compare Cities
                        <span className="ml-2 group-hover:translate-x-1 transition-transform inline-block">→</span>
                    </Button>
                </div>
            </div>

            {hasError && (
                <div className="p-4 mb-8 glass bg-red-500/10 border-red-500/20 rounded-2xl flex items-center gap-3 text-red-500 animate-in slide-in-from-top-4">
                    <AlertCircle className="w-5 h-5 shrink-0" />
                    <p className="font-medium">{geoError || weatherError || aqiError}</p>
                </div>
            )}

            {isLoading && !weatherData && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-pulse">
                    <div className="lg:col-span-2 space-y-6">
                        <Skeleton className="h-[300px] w-full rounded-3xl glass" />
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <Skeleton className="h-[200px] w-full rounded-3xl glass" />
                            <Skeleton className="h-[200px] w-full rounded-3xl glass" />
                        </div>
                        <Skeleton className="h-[400px] w-full rounded-3xl glass" />
                    </div>
                    <div className="space-y-6">
                        <Skeleton className="h-[500px] w-full rounded-3xl glass" />
                        <Skeleton className="h-[300px] w-full rounded-3xl glass" />
                    </div>
                </div>
            )}

            {!isLoading && weatherData && aqiData && city && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Main Content Column */}
                    <div className="lg:col-span-2 space-y-6">
                        <CurrentWeather data={weatherData.current} />

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <AQIIndicator data={aqiData} className="h-full" />
                            <HealthWarning data={aqiData} className="h-full" />
                        </div>

                        <WeatherCharts weatherData={weatherData} aqiData={aqiData} />

                        {/* Show Map only on mobile in this column, generally visible on Desktop right column */}
                        <div className="block lg:hidden">
                            <CityMap lat={city.lat} lon={city.lon} city={city.name} aqiData={aqiData} className="rounded-3xl glass overflow-hidden" />
                        </div>
                    </div>

                    {/* Sidebar Column */}
                    <div className="space-y-6">
                        <ForecastCards data={weatherData.forecast} />
                        <div className="hidden lg:block">
                            <CityMap lat={city.lat} lon={city.lon} city={city.name} aqiData={aqiData} className="rounded-3xl glass overflow-hidden" />
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
