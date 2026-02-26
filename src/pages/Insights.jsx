import { Link } from 'react-router-dom';
import { AlertTriangle, Info, Wind } from 'lucide-react';

export function Insights() {
    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <header className="mb-8">
                <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white">
                    Air Quality Insights
                </h1>
                <p className="mt-2 text-slate-700 dark:text-slate-400 font-medium">
                    Understanding the data behind the air you breathe.
                </p>
            </header>

            <div className="grid md:grid-cols-2 gap-6">
                <div className="glass rotate-0 rounded-2xl p-6 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 opacity-10">
                        <Wind className="w-32 h-32 text-slate-500 dark:text-white" />
                    </div>
                    <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                        <Info className="w-5 h-5 text-primary" />
                        What is AQI?
                    </h2>
                    <p className="text-slate-700 dark:text-slate-300 mb-4 font-medium leading-relaxed">
                        The Air Quality Index (AQI) is used for reporting daily air quality. It tells you how clean or polluted your air is, and what associated health effects might be a concern for you.
                    </p>
                    <p className="text-slate-700 dark:text-slate-300 font-medium leading-relaxed">
                        The AQI focuses on health effects you may experience within a few hours or days after breathing polluted air.
                    </p>
                </div>

                <div className="glass rounded-2xl p-6">
                    <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">AQI Scale Explained</h2>
                    <div className="space-y-4">
                        <ScaleItem range="0 - 50" label="Good" color="bg-green-500" desc="Air quality is satisfactory." />
                        <ScaleItem range="51 - 100" label="Moderate" color="bg-yellow-500" desc="Acceptable quality for most." />
                        <ScaleItem range="101 - 150" label="Unhealthy for Sensitive Groups" color="bg-orange-500" desc="May affect those with sensitivities." />
                        <ScaleItem range="151 - 200" label="Unhealthy" color="bg-red-500" desc="Everyone may begin to experience effects." />
                        <ScaleItem range="201+" label="Very Unhealthy" color="bg-purple-600" desc="Health warnings of emergency conditions." />
                    </div>
                </div>
            </div>
        </div>
    );
}

function ScaleItem({ range, label, color, desc }) {
    return (
        <div className="flex items-start gap-4 p-3 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors border border-transparent hover:border-slate-200 dark:hover:border-slate-700">
            <div className={`mt-1 w-4 h-4 rounded-full ${color} shrink-0 shadow-sm`} />
            <div>
                <div className="flex items-center gap-2 mb-1">
                    <span className="font-bold text-slate-900 dark:text-slate-100">{label}</span>
                    <span className="text-sm font-semibold text-slate-700 bg-slate-200 dark:text-slate-300 dark:bg-slate-700 px-2 py-0.5 rounded-full shadow-sm">{range}</span>
                </div>
                <p className="text-sm font-medium text-slate-600 dark:text-slate-400">{desc}</p>
            </div>
        </div>
    );
}
