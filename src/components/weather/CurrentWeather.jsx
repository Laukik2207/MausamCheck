import { Cloud, CloudDrizzle, CloudFog, CloudLightning, CloudRain, CloudSnow, Droplets, Sun, Wind } from 'lucide-react';
import { Card, CardContent } from '../ui/Card';
import { formatTemperature, formatTime } from '../../utils/formatters';
import { cn } from '../../utils/cn';

export function CurrentWeather({ data, className }) {
    if (!data) return null;

    const {
        main: { temp, feels_like, temp_min, temp_max, humidity },
        weather,
        wind: { speed },
        sys: { sunrise, sunset },
        name
    } = data;

    const condition = weather[0];

    // Determine if it's currently night based on icon code ('n' means night)
    const isNight = condition.icon.includes('n');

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
        <Card className={cn("glass overflow-hidden relative animate-in fade-in zoom-in-95 duration-500", className)}>
            {/* Dynamic background gradient based on time/weather */}
            <div className={`absolute inset-0 opacity-20 dark:opacity-40 transition-colors duration-1000 ${isNight
                ? 'bg-gradient-to-br from-indigo-900 to-slate-900'
                : 'bg-gradient-to-br from-blue-400 to-cyan-300'
                }`} />

            <CardContent className="p-6 relative z-10">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
                    <div>
                        <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-1 text-text-primary">{name}</h2>
                        <p className="text-text-muted capitalize text-lg flex items-center gap-2">
                            {condition.description}
                        </p>
                    </div>
                    <div className="p-4 bg-white/40 dark:bg-black/40 rounded-3xl text-primary shadow-lg backdrop-blur-md border border-white/20 animate-pulse-slow">
                        {getWeatherIcon(condition.icon, "w-12 h-12")}
                    </div>
                </div>

                <div className="mb-8">
                    <div className="flex items-start gap-1">
                        <span className="text-6xl md:text-8xl font-black tracking-tighter bg-gradient-to-br from-[var(--text-primary)] to-[var(--text-secondary)] bg-clip-text text-transparent">
                            {Math.round(temp)}
                        </span>
                        <span className="text-3xl md:text-4xl font-bold text-text-muted mt-2">°C</span>
                    </div>
                    <div className="text-sm md:text-base text-text-secondary font-bold mt-2 bg-white/40 dark:bg-black/40 w-fit px-3 py-1 rounded-full backdrop-blur-sm border border-white/20">
                        Feels like {formatTemperature(feels_like)} &bull; H: {formatTemperature(temp_max)} L: {formatTemperature(temp_min)}
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/40 dark:bg-black/40 backdrop-blur-md shadow-inner border border-white/20 transition-transform hover:scale-105">
                        <div className="p-2 bg-blue-500/20 rounded-full text-blue-600 dark:text-blue-400">
                            <Wind className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-xs text-text-muted font-bold uppercase tracking-wider">Wind</p>
                            <p className="font-bold text-lg text-text-primary">{speed} <span className="text-sm font-normal">m/s</span></p>
                        </div>
                    </div>
                    <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/40 dark:bg-black/40 backdrop-blur-md shadow-inner border border-white/20 transition-transform hover:scale-105">
                        <div className="p-2 bg-cyan-500/20 rounded-full text-cyan-600 dark:text-cyan-400">
                            <Droplets className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-xs text-text-muted font-bold uppercase tracking-wider">Humidity</p>
                            <p className="font-bold text-lg text-text-primary">{humidity}<span className="text-sm font-normal">%</span></p>
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
