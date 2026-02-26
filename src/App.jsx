import { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import { AppLayout } from './layout/AppLayout';
import { Dashboard } from './pages/Dashboard';
import { Skeleton } from './components/ui/Skeleton';

// Code-split secondary pages
const Comparison = lazy(() => import('./pages/Comparison').then(module => ({ default: module.Comparison })));
const Insights = lazy(() => import('./pages/Insights').then(module => ({ default: module.Insights })));
const About = lazy(() => import('./pages/About').then(module => ({ default: module.About })));
const Contact = lazy(() => import('./pages/Contact').then(module => ({ default: module.Contact })));
const NotFound = lazy(() => import('./pages/NotFound').then(module => ({ default: module.NotFound })));

// Fallback loader for lazy pages
const PageFallback = () => (
  <div className="w-full h-[60vh] flex items-center justify-center animate-in fade-in duration-500">
    <div className="space-y-6 w-full max-w-4xl px-4">
      <Skeleton className="h-24 w-full rounded-2xl glass" />
      <Skeleton className="h-[400px] w-full rounded-3xl glass" />
    </div>
  </div>
);

function App() {
  // Removed useTheme() to prevent full app re-renders on theme toggle.
  // The theme class ('dark'/'light') is now applied directly to document.documentElement in ThemeContext.jsx,
  // making re-renders at the App level unnecessary. The background stars are also handled via CSS.

  return (
    <div className="app-container relative min-h-screen text-slate-900 dark:text-slate-50 transition-colors duration-400">
      {/* Night theme stars container (visibility handled by CSS based on .dark parent class on html element) */}
      <div className="stars-bg"></div>

      <Suspense fallback={<PageFallback />}>
        <Routes>
          <Route path="/" element={<AppLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="compare" element={<Comparison />} />
            <Route path="insights" element={<Insights />} />
            <Route path="about" element={<About />} />
            <Route path="contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Suspense>
    </div>
  );
}

export default App;
