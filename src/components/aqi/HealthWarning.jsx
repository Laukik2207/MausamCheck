import { AlertTriangle, HeartPulse, CheckCircle2, ShieldAlert } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';
import { getAQILevel } from './AQIIndicator';
import { cn } from '../../utils/cn';

export function HealthWarning({ data, className }) {
    if (!data || !data.current) return null;

    const aqiValue = data.current.us_aqi || data.current.european_aqi || 0;
    const level = getAQILevel(aqiValue);

    let icon, title, description, colorClass;

    if (level <= 2) {
        icon = <CheckCircle2 className="w-6 h-6 text-green-500" />;
        title = "Good Air Quality";
        description = "Air quality is considered satisfactory, and air pollution poses little or no risk. It's a great day for outdoor activities.";
        colorClass = "bg-green-100/50 dark:bg-green-950/40 border-green-200 dark:border-green-900";
    } else if (level === 3) {
        icon = <HeartPulse className="w-6 h-6 text-orange-500" />;
        title = "Health Alert: Sensitive Groups";
        description = "Members of sensitive groups (people with asthma or heart disease) may experience health effects. The general public is not likely to be affected.";
        colorClass = "bg-orange-100/50 dark:bg-orange-950/40 border-orange-200 dark:border-orange-900";
    } else if (level === 4) {
        icon = <AlertTriangle className="w-6 h-6 text-red-500" />;
        title = "Unhealthy conditions";
        description = "Everyone may begin to experience health effects; members of sensitive groups may experience more serious health effects. Reduce prolonged or heavy exertion.";
        colorClass = "bg-red-100/50 dark:bg-red-950/40 border-red-200 dark:border-red-900";
    } else {
        icon = <ShieldAlert className="w-6 h-6 text-purple-600" />;
        title = "Hazardous Warning";
        description = "Health warnings of emergency conditions. The entire population is more likely to be affected. Avoid all outdoor physical activities.";
        colorClass = "bg-purple-100/50 dark:bg-purple-950/40 border-purple-200 dark:border-purple-900";
    }

    return (
        <Card key={aqiValue} className={cn("glass animate-in fade-in slide-in-from-bottom-4 duration-700 h-full", className)}>
            <CardHeader className="pb-3 border-b border-border/50">
                <CardTitle className="text-sm font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                    Health Recommendations
                </CardTitle>
            </CardHeader>
            <CardContent className="pt-4 h-[calc(100%-3rem)] flex flex-col justify-center">
                <div className={`p-5 rounded-2xl border flex flex-col md:flex-row gap-4 shadow-sm backdrop-blur-sm transition-all duration-300 hover:shadow-md ${colorClass}`}>
                    <div className="shrink-0 p-3 bg-white/50 dark:bg-black/50 rounded-xl w-fit h-fit shadow-sm">
                        {icon}
                    </div>
                    <div>
                        <h4 className="font-semibold text-lg mb-2">{title}</h4>
                        <p className="text-sm leading-relaxed opacity-90">{description}</p>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
