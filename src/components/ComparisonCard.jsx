import { ArrowUp, ArrowDown, Minus } from 'lucide-react';

export function ComparisonCard({ title, value1, value2, unit, invertColors = false }) {
    if (value1 === undefined || value2 === undefined) return null;

    const diff = Number(value1) - Number(value2);
    const absDiff = Math.abs(diff);
    const isEqual = diff === 0;

    // For things like AQI, lower is better. For temp, higher is "warmer".
    // invertColors = true means higher is worse (like AQI)
    let colorBadge = "bg-slate-500/20 text-slate-500";
    let Icon = Minus;

    if (!isEqual) {
        if (diff > 0) {
            colorBadge = invertColors ? "bg-red-500/20 text-red-500 dark:text-red-400" : "bg-green-500/20 text-green-600 dark:text-green-400";
            Icon = ArrowUp;
        } else {
            colorBadge = invertColors ? "bg-green-500/20 text-green-600 dark:text-green-400" : "bg-blue-500/20 text-blue-600 dark:text-blue-400";
            Icon = ArrowDown;
        }
    }

    let textDiff = '';
    if (!isEqual) {
        if (title === "Temperature") {
            textDiff = diff > 0 ? `${absDiff}${unit} warmer` : `${absDiff}${unit} cooler`;
        } else if (title === "AQI") {
            textDiff = diff > 0 ? `${absDiff} pts higher` : `${absDiff} pts lower`;
        } else if (title === "Humidity") {
            textDiff = diff > 0 ? `${absDiff}${unit} more` : `${absDiff}${unit} less`;
        } else {
            textDiff = `${absDiff}${unit} diff`;
        }
    } else {
        textDiff = "Equal";
    }

    return (
        <div className="flex justify-between items-center py-3 border-b border-white/10 last:border-0 group">
            <span className="text-slate-600 dark:text-slate-400 text-sm font-medium">{title}</span>
            <div className="flex items-center gap-3">
                <span className="font-bold text-lg hidden md:block opacity-50 group-hover:opacity-100 transition-opacity">
                    {value1}{unit}
                </span>
                <div className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-bold ${colorBadge}`}>
                    {!isEqual && <Icon className="w-3 h-3" />}
                    <span>{textDiff}</span>
                </div>
                <span className="font-bold text-lg">
                    {value2}{unit}
                </span>
            </div>
        </div>
    );
}
