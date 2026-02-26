import { Github, Code, Layout, Globe } from 'lucide-react';

export function About() {
    return (
        <div className="max-w-3xl mx-auto space-y-12 py-8 animate-in fade-in duration-500">
            <div className="text-center space-y-4">
                <h1 className="text-4xl font-bold">About MausamCheck</h1>
                <p className="text-lg text-slate-600 dark:text-slate-400">
                    A modern, intelligent Weather & Air Quality platform providing precise, comparative environmental data.
                </p>
            </div>

            <div className="glass rounded-3xl p-8 shadow-xl">
                <h2 className="text-2xl font-semibold mb-6 border-b border-slate-200 dark:border-slate-800 pb-2">
                    Platform Architecture
                </h2>
                <div className="grid sm:grid-cols-2 gap-8">
                    <FeatureCard
                        icon={<Layout className="w-6 h-6 text-blue-500" />}
                        title="Modern UI"
                        desc="Built with React, Vite, and Tailwind CSS. Features an advanced glassmorphism design system with responsive layouts."
                    />
                    <FeatureCard
                        icon={<Globe className="w-6 h-6 text-green-500" />}
                        title="Live Data"
                        desc="Aggregates data from OpenWeatherMap and Open-Meteo for accurate, comprehensive environmental insights."
                    />
                    <FeatureCard
                        icon={<Code className="w-6 h-6 text-purple-500" />}
                        title="Clean Code"
                        desc="Utilizes functional components, custom hooks, and React Context for a scalable, maintainable architecture."
                    />
                    <FeatureCard
                        icon={<Github className="w-6 h-6 text-slate-800 dark:text-slate-200" />}
                        title="Open Features"
                        desc="Includes favorite locations, recent searches, dark mode persistency, and a dedicated multi-city comparison view."
                    />
                </div>
            </div>
        </div>
    );
}

function FeatureCard({ icon, title, desc }) {
    return (
        <div className="space-y-3">
            <div className="p-3 bg-slate-100 dark:bg-slate-800 rounded-2xl w-fit">
                {icon}
            </div>
            <h3 className="text-lg font-medium">{title}</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {desc}
            </p>
        </div>
    );
}
