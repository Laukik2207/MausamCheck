import { Cloud, CloudDrizzle, CloudFog, CloudLightning, CloudRain, CloudSnow, Sun } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';
import { formatTemperature, formatDate } from '../../utils/formatters';
import { cn } from '../../utils/cn';

export function ForecastCards({ data, className }) {
    if (!data || !data.list) return null;

    // Group forecast by day and get daily min/max
    const dailyForecasts = data.list.reduce((acc, current) => {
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
        <Card className={cn("glass animate-in fade-in slide-in-from-right-8 duration-700", className)}>
            <CardHeader className="border-b border-border/50 pb-4">
                <CardTitle className="text-text-primary">5-Day Forecast</CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
                <div className="space-y-3">
                    {forecasts.map((forecast, index) => (
                        <div key={index} className="flex items-center justify-between p-4 rounded-2xl bg-white dark:bg-black/40 hover:bg-slate-50 dark:hover:bg-black/60 transition-all duration-300 hover:scale-[1.02] hover:shadow-md cursor-default border border-slate-100 dark:border-white/20 shadow-sm dark:shadow-none">
                            <div className="w-24 text-sm font-semibold text-slate-800 dark:text-text-primary">
                                {formatDate(forecast.date)}
                            </div>
                            <div className="flex items-center gap-3">
                                {getWeatherIcon(forecast.weather.icon, "w-6 h-6 text-primary drop-shadow-sm")}
                                <span className="w-20 text-xs font-semibold text-slate-600 dark:text-text-secondary capitalize truncate hidden sm:inline-block">
                                    {forecast.weather.description}
                                </span>
                            </div>
                            <div className="flex items-center gap-3 text-sm">
                                <span className="w-10 text-right font-black text-slate-900 dark:text-text-primary">{formatTemperature(forecast.max)}</span>
                                <span className="w-10 text-right font-bold text-slate-500 dark:text-text-muted">{formatTemperature(forecast.min)}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}
