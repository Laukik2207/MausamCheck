import { useState, useCallback } from 'react';
import { ArrowLeft, Loader2, AlertCircle } from 'lucide-react';
import { useGeocode } from '../hooks/useGeocode';
import { useWeather } from '../hooks/useWeather';
import { useAQI } from '../hooks/useAQI';
import { SearchBar } from '../components/SearchBar';
import { CurrentWeather } from '../components/weather/CurrentWeather';
import { AQIIndicator } from '../components/aqi/AQIIndicator';
import { Button } from '../components/ui/Button';

const CityColumn = ({ index, city, data, onSearch }) => {
    const handleSearch = useCallback((query) => {
        onSearch(query, index);
    }, [onSearch, index]);

    return (
        <div className="flex flex-col gap-6 w-full lg:w-1/2">
            <div className="bg-white/5 dark:bg-black/20 p-4 rounded-xl border border-white/10">
                <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">City {index}</h3>
                <SearchBar
                    onSearch={handleSearch}
                    loading={data.loading}
                />
            </div>

            {data.error && (
                <div className="p-4 bg-destructive/10 border border-destructive/20 rounded-xl flex items-center gap-3 text-destructive">
                    <AlertCircle className="w-5 h-5" />
                    <p>{data.error}</p>
                </div>
            )}

            {data.loading && (
                <div className="flex justify-center items-center h-64">
                    <Loader2 className="w-10 h-10 animate-spin text-primary" />
                </div>
            )}

            {!data.loading && data.weather && data.aqi && (
                <div className="space-y-6 animate-in fade-in duration-500">
                    <CurrentWeather data={data.weather.current} />
                    <AQIIndicator data={data.aqi} />

                    <div className="glass rounded-xl p-6">
                        <h4 className="font-semibold mb-4 text-center">Comparison Key Metrics</h4>
                        <div className="space-y-4">
                            <div className="flex justify-between items-center py-2 border-b border-white/10">
                                <span className="text-muted-foreground text-sm">Temperature</span>
                                <span className="font-bold text-lg">{Math.round(data.weather.current.main.temp)}°C</span>
                            </div>
                            <div className="flex justify-between items-center py-2 border-b border-white/10">
                                <span className="text-muted-foreground text-sm">Humidity</span>
                                <span className="font-bold text-lg">{data.weather.current.main.humidity}%</span>
                            </div>
                            <div className="flex justify-between items-center py-2 border-b border-white/10">
                                <span className="text-muted-foreground text-sm">Wind Speed</span>
                                <span className="font-bold text-lg">{data.weather.current.wind.speed} m/s</span>
                            </div>
                            <div className="flex justify-between items-center py-2">
                                <span className="text-muted-foreground text-sm">AQI (US)</span>
                                <span className="font-bold text-lg">{data.aqi.current.us_aqi || data.aqi.current.european_aqi || '--'}</span>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {!data.loading && !data.weather && !data.error && (
                <div className="h-64 border-2 border-dashed border-white/20 rounded-xl flex items-center justify-center text-muted-foreground">
                    Search for a city to compare
                </div>
            )}
        </div>
    );
};

export function Comparison({ onBackClick }) {
    const [city1, setCity1] = useState(null);
    const [city2, setCity2] = useState(null);

    const [data1, setData1] = useState({ weather: null, aqi: null, loading: false, error: null });
    const [data2, setData2] = useState({ weather: null, aqi: null, loading: false, error: null });

    const { getCoordinates } = useGeocode();
    const { getWeather } = useWeather();
    const { getAQI } = useAQI();

    const fetchCityData = useCallback(async (cityName, index) => {
        const setCity = index === 1 ? setCity1 : setCity2;
        const setData = index === 1 ? setData1 : setData2;

        setData(prev => ({ ...prev, loading: true, error: null }));

        try {
            const location = await getCoordinates(cityName);

            if (!location) {
                throw new Error('City not found');
            }

            setCity(location.name);

            const [weather, aqi] = await Promise.all([
                getWeather(location.lat, location.lon),
                getAQI(location.lat, location.lon)
            ]);

            setData({
                weather: weather,
                aqi: aqi,
                loading: false,
                error: null
            });
        } catch (err) {
            setData(prev => ({
                ...prev,
                loading: false,
                error: err.message || 'Failed to load data for this city'
            }));
        }
    }, [getCoordinates, getWeather, getAQI]);

    return (
        <div className="container mx-auto px-4 py-8 max-w-7xl animate-in fade-in duration-500">
            <div className="flex items-center gap-4 mb-8">
                <Button
                    variant="outline"
                    size="icon"
                    onClick={onBackClick}
                    className="rounded-full w-10 h-10 hover:bg-white/10 transition-colors border-white/20"
                >
                    <ArrowLeft className="w-5 h-5" />
                </Button>
                <h1 className="text-2xl font-bold">Compare Cities</h1>
            </div>

            <div className="flex flex-col lg:flex-row gap-8">
                <CityColumn index={1} city={city1} data={data1} onSearch={fetchCityData} />

                {/* VS Divider for lg screens */}
                <div className="hidden lg:flex items-center justify-center -mx-4 z-10">
                    <div className="w-12 h-12 rounded-full glass flex items-center justify-center font-black text-primary shadow-lg ring-4 ring-background border-none">
                        VS
                    </div>
                </div>

                <CityColumn index={2} city={city2} data={data2} onSearch={fetchCityData} />
            </div>
        </div>
    );
}
