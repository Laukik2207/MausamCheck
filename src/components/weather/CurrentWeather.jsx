import { Cloud, CloudDrizzle, CloudFog, CloudLightning, CloudRain, CloudSnow, Droplets, Sun, Wind } from 'lucide-react';
import { Card, CardContent } from '../ui/Card';
import { formatTemperature, formatTime } from '../../utils/formatters';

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
            <CardContent className="p-6">
                <div className="flex justify-between items-start mb-6">
                    <div>
                        <h2 className="text-3xl font-bold tracking-tight mb-1">{name}</h2>
                        <p className="text-muted-foreground capitalize">{condition.description}</p>
                    </div>
                    <div className="p-3 bg-primary/10 rounded-2xl text-primary">
                        {getWeatherIcon(condition.icon, "w-10 h-10")}
                    </div>
                </div>

                <div className="mb-8">
                    <div className="flex items-end gap-2">
                        <span className="text-6xl font-black tracking-tighter">
                            {formatTemperature(temp)}
                        </span>
                    </div>
                    <div className="text-sm text-muted-foreground mt-2 font-medium">
                        Feels like {formatTemperature(feels_like)} &bull; H: {formatTemperature(temp_max)} L: {formatTemperature(temp_min)}
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 dark:bg-black/20">
                        <Wind className="w-5 h-5 text-blue-400" />
                        <div>
                            <p className="text-xs text-muted-foreground">Wind Speed</p>
                            <p className="font-semibold">{speed} m/s</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 dark:bg-black/20">
                        <Droplets className="w-5 h-5 text-blue-400" />
                        <div>
                            <p className="text-xs text-muted-foreground">Humidity</p>
                            <p className="font-semibold">{humidity}%</p>
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
