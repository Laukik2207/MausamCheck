import { Cloud, CloudDrizzle, CloudFog, CloudLightning, CloudRain, CloudSnow, Sun } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';
import { formatTemperature, formatDate } from '../../utils/formatters';

export function ForecastCards({ data, className }) {
    if (!data || !data.list) return null;

    // Group forecast by day and get daily min/max
    const dailyForecasts = data.list.reduce((acc, current) => {
        // OpenWeather API returns data every 3 hours. We will group them by day.
        const dateStr = current.dt_txt.split(' ')[0];

        if (!acc[dateStr]) {
            acc[dateStr] = {
                date: current.dt,
                min: current.main.temp_min,
                max: current.main.temp_max,
                weather: current.weather[0], // taking condition of the first 3hr period of the day
            };
        } else {
            acc[dateStr].min = Math.min(acc[dateStr].min, current.main.temp_min);
            acc[dateStr].max = Math.max(acc[dateStr].max, current.main.temp_max);
            // Try to get midday weather condition if available (approximated by taking the middle entries)
            if (current.dt_txt.includes('12:00:00')) {
                acc[dateStr].weather = current.weather[0];
            }
        }
        return acc;
    }, {});

    // Extract the next 5 days
    const forecasts = Object.values(dailyForecasts).slice(1, 6);

    const getWeatherIcon = (iconCode, className) => {
        switch (iconCode.substring(0, 2)) {
            case '01': return <Sun className={className} />;
            case '02':
            case '03':
            case '04': return <Cloud className={className} />;
            case '09': return <CloudDrizzle className={className} />;
            case '10': return <CloudRain className={className} />;
            case '11': return <CloudLightning className={className} />;
            case '13': return <CloudSnow className={className} />;
            case '50': return <CloudFog className={className} />;
            default: return <Sun className={className} />;
        }
    };

    return (
        <Card className={className}>
            <CardHeader>
                <CardTitle>5-Day Forecast</CardTitle>
            </CardHeader>
            <CardContent className="pt-2">
                <div className="space-y-4">
                    {forecasts.map((forecast, index) => (
                        <div key={index} className="flex items-center justify-between p-3 rounded-xl bg-white/5 dark:bg-black/20 hover:bg-white/10 dark:hover:bg-black/30 transition-colors">
                            <div className="w-24 text-sm font-medium">
                                {formatDate(forecast.date)}
                            </div>
                            <div className="flex items-center gap-3">
                                {getWeatherIcon(forecast.weather.icon, "w-6 h-6 text-primary")}
                                <span className="w-20 text-xs text-muted-foreground capitalize truncate hidden sm:inline-block">
                                    {forecast.weather.description}
                                </span>
                            </div>
                            <div className="flex items-center gap-3 text-sm font-semibold">
                                <span className="w-10 text-right">{formatTemperature(forecast.max)}</span>
                                <span className="w-10 text-right text-muted-foreground">{formatTemperature(forecast.min)}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}
