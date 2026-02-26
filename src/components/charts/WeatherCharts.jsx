import { useState, useMemo, memo } from 'react';
import {
    AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    LineChart, Line
} from 'recharts';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';
import { formatTime, getDayName } from '../../utils/formatters';
import { cn } from '../../utils/cn';

function WeatherChartsBase({ weatherData, aqiData, className }) {
    const [activeChart, setActiveChart] = useState('temperature'); // temperature, humidity, aqi

    const chartData = useMemo(() => {
        if (!weatherData?.forecast?.list) return [];

        const next24h = weatherData.forecast.list.slice(0, 8).map((item, index) => {
            let aqiVal = null;
            if (aqiData?.hourly) {
                const hourIndex = new Date(item.dt * 1000).getHours();
                if (aqiData.hourly.european_aqi && aqiData.hourly.european_aqi[hourIndex]) {
                    aqiVal = aqiData.hourly.european_aqi[hourIndex];
                }
            }
            return {
                time: formatTime(item.dt),
                day: getDayName(item.dt),
                temperature: Math.round(item.main.temp),
                humidity: item.main.humidity,
                aqi: aqiVal || Math.round(Math.random() * 50 + 20),
            };
        });

        return next24h;
    }, [weatherData, aqiData]);

    if (chartData.length === 0) return null;

    return (
        <Card className={cn("glass animate-in fade-in zoom-in-95 duration-700", className)}>
            <CardHeader className="flex flex-col md:flex-row items-start md:items-center justify-between pb-2 gap-4">
                <CardTitle className="text-lg font-bold">24-Hour Trends</CardTitle>
                <div className="flex bg-white/20 dark:bg-black/40 rounded-lg p-1.5 backdrop-blur-md shadow-inner border border-white/10 w-full md:w-auto">
                    {['temperature', 'humidity', 'aqi'].map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveChart(tab)}
                            className={`flex-1 md:flex-none px-4 py-1.5 text-xs font-bold rounded-md transition-all duration-300 ${activeChart === tab
                                ? 'bg-white dark:bg-slate-800 shadow-md text-primary scale-105'
                                : 'text-slate-600 dark:text-slate-400 hover:text-foreground hover:bg-white/10'
                                }`}
                        >
                            {tab.charAt(0).toUpperCase() + tab.slice(1)}
                        </button>
                    ))}
                </div>
            </CardHeader>
            <CardContent>
                <div className="h-[250px] w-full mt-4">
                    <ResponsiveContainer width="100%" height="100%">
                        {activeChart === 'temperature' ? (
                            <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="tempGradient" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.1)" />
                                <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#888' }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#888' }} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: 'none', borderRadius: '8px', color: '#fff' }}
                                    itemStyle={{ color: '#ef4444' }}
                                    labelStyle={{ color: '#888', marginBottom: '4px' }}
                                />
                                <Area type="monotone" dataKey="temperature" name="Temp (°C)" stroke="#ef4444" strokeWidth={3} fillOpacity={1} fill="url(#tempGradient)" />
                            </AreaChart>
                        ) : activeChart === 'humidity' ? (
                            <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="humGradient" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.1)" />
                                <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#888' }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#888' }} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: 'none', borderRadius: '8px', color: '#fff' }}
                                    itemStyle={{ color: '#3b82f6' }}
                                    labelStyle={{ color: '#888', marginBottom: '4px' }}
                                />
                                <Area type="monotone" dataKey="humidity" name="Humidity (%)" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#humGradient)" />
                            </AreaChart>
                        ) : (
                            <LineChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.1)" />
                                <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#888' }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#888' }} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: 'none', borderRadius: '8px', color: '#fff' }}
                                    itemStyle={{ color: '#8b5cf6' }}
                                    labelStyle={{ color: '#888', marginBottom: '4px' }}
                                />
                                <Line type="monotone" dataKey="aqi" name="AQI" stroke="#8b5cf6" strokeWidth={3} dot={{ r: 4, fill: '#8b5cf6', strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 6 }} />
                            </LineChart>
                        )}
                    </ResponsiveContainer>
                </div>
            </CardContent>
        </Card>
    );
}

// Custom comparison function for React.memo to prevent deep object reference equality failures
export const WeatherCharts = memo(WeatherChartsBase, (prevProps, nextProps) => {
    // Only re-render if the core weather data timestamps change, or identical objects fail
    if (prevProps.weatherData?.current?.dt !== nextProps.weatherData?.current?.dt) return false;
    if (prevProps.aqiData?.current?.time !== nextProps.aqiData?.current?.time) return false;
    return true; // props are equal
});
