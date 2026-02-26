import { AlertTriangle, Info, CheckCircle, AlertCircle } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';
import { cn } from '../../utils/cn';

export const aqiColorScale = {
    1: { color: 'bg-green-500', text: 'text-green-500', label: 'Good' },
    2: { color: 'bg-yellow-400', text: 'text-yellow-500', label: 'Moderate' },
    3: { color: 'bg-orange-500', text: 'text-orange-500', label: 'Unhealthy for Sensitive Groups' },
    4: { color: 'bg-red-500', text: 'text-red-500', label: 'Unhealthy' },
    5: { color: 'bg-purple-500', text: 'text-purple-500', label: 'Very Unhealthy' },
    6: { color: 'bg-rose-900', text: 'text-rose-900', label: 'Hazardous' },
};

export function getAQILevel(aqi) {
    if (aqi <= 50) return 1;
    if (aqi <= 100) return 2;
    if (aqi <= 150) return 3;
    if (aqi <= 200) return 4;
    if (aqi <= 300) return 5;
    return 6;
}

export function AQIIndicator({ data, className }) {
    if (!data || !data.current) return null;

    const aqiValue = data.current.us_aqi || data.current.european_aqi || 0;
    const levelIndex = getAQILevel(aqiValue);
    const aqiDetails = aqiColorScale[levelIndex] || aqiColorScale[1];

    return (
        <Card
            key={aqiValue} // Force remount on data change to trigger animation
            className={cn("overflow-hidden border-t-4 glass animate-in fade-in zoom-in-95 duration-500", aqiDetails.color.replace('bg-', 'border-'), className)}
        >
            <CardContent className="p-6">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                    <div className="flex items-center gap-4">
                        <div className={cn("w-20 h-20 rounded-full flex items-center justify-center text-3xl font-black shadow-lg text-white transition-all duration-700 hover:scale-105", aqiDetails.color)}>
                            {Math.round(aqiValue)}
                        </div>
                        <div>
                            <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-1">Air Quality Index</p>
                            <h3 className={cn("text-2xl font-bold", aqiDetails.text)}>{aqiDetails.label}</h3>
                        </div>
                    </div>

                    <div className="w-full md:w-auto grid grid-cols-2 gap-4">
                        <div className="p-3 bg-white/40 dark:bg-black/40 rounded-xl backdrop-blur-md shadow-inner border border-white/20">
                            <p className="text-xs text-muted-foreground">PM2.5</p>
                            <p className="font-semibold">{data.current.pm2_5} <span className="text-xs font-normal opacity-70">µg/m³</span></p>
                        </div>
                        <div className="p-3 bg-white/40 dark:bg-black/40 rounded-xl backdrop-blur-md shadow-inner border border-white/20">
                            <p className="text-xs text-muted-foreground">PM10</p>
                            <p className="font-semibold">{data.current.pm10} <span className="text-xs font-normal opacity-70">µg/m³</span></p>
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
