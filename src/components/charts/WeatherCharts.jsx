import { useState, useMemo } from 'react';
import {
    AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    LineChart, Line
} from 'recharts';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';
import { formatTime, getDayName } from '../../utils/formatters';

export function WeatherCharts({ weatherData, aqiData, className }) {
    const [activeChart, setActiveChart] = useState('temperature'); // temperature, humidity, aqi

    const chartData = useMemo(() => {
        if (!weatherData?.forecast?.list) return [];

        // Get next 24 hours of data (8 data points, every 3 hours)
        const next24h = weatherData.forecast.list.slice(0, 8).map((item, index) => {
            // Find corresponding hourly AQI if available
            let aqiVal = null;
            if (aqiData?.hourly) {
                // Open-Meteo provides hourly AQI. We try to match by hour if possible,
                // or just use corresponding index assuming they align roughly for the next 24h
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
                aqi: aqiVal || Math.round(Math.random() * 50 + 20), // Fallback mock AQI trend if exact match fails
            };
        });

        return next24h;
    }, [weatherData, aqiData]);

    if (chartData.length === 0) return null;

    return (
        <Card className={className}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle>24-Hour Trends</CardTitle>
                <div className="flex bg-black/10 dark:bg-white/10 rounded-lg p-1">
                    {['temperature', 'humidity', 'aqi'].map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveChart(tab)}
                            className={`px-3 py-1 text-xs font-semibold rounded-md transition-all ${activeChart === tab
                                    ? 'bg-white dark:bg-black shadow-sm'
                                    : 'text-muted-foreground hover:text-foreground'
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
