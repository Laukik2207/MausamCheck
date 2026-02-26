import { useState, useCallback, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Loader2, AlertCircle } from 'lucide-react';
import { useGeocode } from '../hooks/useGeocode';
import { useWeather } from '../hooks/useWeather';
import { useAQI } from '../hooks/useAQI';
import { useCity } from '../context/CityContext';
import { SearchBar } from '../components/SearchBar';
import { CurrentWeather } from '../components/weather/CurrentWeather';
import { AQIIndicator } from '../components/aqi/AQIIndicator';
import { Button } from '../components/ui/Button';
import { ComparisonCard } from '../components/ComparisonCard';

const CityColumn = ({ index, city, data, onSearch }) => {
    const handleSearch = useCallback((query) => {
        onSearch(query, index);
    }, [onSearch, index]);

    return (
        <div className="flex flex-col gap-6 w-full lg:w-1/2">
            <div className="bg-white/5 dark:bg-black/20 p-4 rounded-xl border border-white/10 glass">
                <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">City {index}</h3>
                <SearchBar
                    onSearch={handleSearch}
                    loading={data.loading}
                    initialValue={city || ''}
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
                <div className="space-y-6 animate-in fade-in zoom-in-95 duration-500">
                    <div className="text-center py-2">
                        <h2 className="text-3xl font-bold">{city}</h2>
                    </div>
                    <CurrentWeather data={data.weather.current} />
                    <AQIIndicator data={data.aqi} />
                </div>
            )}

            {!data.loading && !data.weather && !data.error && (
                <div className="h-64 border-2 border-dashed border-slate-300 dark:border-white/20 rounded-xl flex items-center justify-center text-muted-foreground bg-white/10 dark:bg-black/10">
                    Search for a city to compare
                </div>
            )}
        </div>
    );
};

export function Comparison() {
    const navigate = useNavigate();
    const { currentCity } = useCity();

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
            if (!location) throw new Error('City not found');
            setCity(location.name);

            const [weather, aqi] = await Promise.all([
                getWeather(location.lat, location.lon),
                getAQI(location.lat, location.lon)
            ]);

            setData({ weather, aqi, loading: false, error: null });
        } catch (err) {
            setData(prev => ({ ...prev, loading: false, error: err.message || 'Failed to load data' }));
        }
    }, [getCoordinates, getWeather, getAQI]);

    // Load current city into City 1 automatically
    useEffect(() => {
        if (currentCity?.name && !city1 && !data1.loading && !data1.weather) {
            fetchCityData(currentCity.name, 1);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [currentCity]);

    const bothLoaded = data1.weather && data2.weather && data1.aqi && data2.aqi;

    return (
        <div className="animate-in fade-in duration-500 mt-4">
            <div className="flex items-center gap-4 mb-8">
                <Button
                    variant="outline"
                    size="icon"
                    onClick={() => navigate('/')}
                    className="rounded-full w-10 h-10 hover:bg-white/10 transition-colors border-slate-200 dark:border-white/20 glass"
                >
                    <ArrowLeft className="w-5 h-5" />
                </Button>
                <div>
                    <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 bg-clip-text text-transparent">
                        Side-by-Side Comparison
                    </h1>
                    <p className="text-sm text-slate-500">Contrast environmental metrics across two cities.</p>
                </div>
            </div>

            <div className="flex flex-col lg:flex-row gap-8 mb-12">
                <CityColumn index={1} city={city1} data={data1} onSearch={fetchCityData} />

                {/* VS Divider for lg screens */}
                <div className="hidden lg:flex items-center justify-center -mx-4 z-10">
                    <div className="w-12 h-12 rounded-full glass flex items-center justify-center font-black text-primary shadow-lg ring-4 ring-slate-100 dark:ring-background border-none bg-white dark:bg-black">
                        VS
                    </div>
                </div>

                <CityColumn index={2} city={city2} data={data2} onSearch={fetchCityData} />
            </div>

            {bothLoaded && (
                <div className="glass rounded-[2rem] p-8 mt-12 mb-8 animate-in slide-in-from-bottom-8 duration-700 shadow-xl border border-white/20 bg-white/40 dark:bg-slate-900/40">
                    <h3 className="text-xl font-bold mb-6 text-center">Difference Analysis</h3>
                    <div className="grid md:grid-cols-2 gap-x-12 gap-y-2">
                        <ComparisonCard
                            title="Temperature"
                            value1={Math.round(data1.weather.current.main.temp)}
                            value2={Math.round(data2.weather.current.main.temp)}
                            unit="°C"
                        />
                        <ComparisonCard
                            title="Humidity"
                            value1={data1.weather.current.main.humidity}
                            value2={data2.weather.current.main.humidity}
                            unit="%"
                        />
                        <ComparisonCard
                            title="Wind Speed"
                            value1={Math.round(data1.weather.current.wind.speed * 10) / 10}
                            value2={Math.round(data2.weather.current.wind.speed * 10) / 10}
                            unit="m/s"
                        />
                        <ComparisonCard
                            title="AQI (US)"
                            value1={data1.aqi.current.us_aqi}
                            value2={data2.aqi.current.us_aqi}
                            unit=""
                            invertColors={true}
                        />
                        <ComparisonCard
                            title="PM 2.5"
                            value1={Math.round(data1.aqi.current.pm2_5)}
                            value2={Math.round(data2.aqi.current.pm2_5)}
                            unit="µg/m³"
                            invertColors={true}
                        />
                        <ComparisonCard
                            title="Visibility"
                            value1={data1.weather.current.visibility / 1000}
                            value2={data2.weather.current.visibility / 1000}
                            unit="km"
                        />
                    </div>
                </div>
            )}
        </div>
    );
}
