import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Dashboard } from './pages/Dashboard';
import { Comparison } from './pages/Comparison';

function App() {
  const [currentView, setCurrentView] = useState('dashboard'); // 'dashboard' | 'comparison'

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#020817] text-slate-900 dark:text-slate-50 transition-colors duration-300">
      {/* Background gradients for aesthetic */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-blue-500/10 dark:bg-blue-600/10 blur-[120px]" />
        <div className="absolute top-[60%] -right-[10%] w-[40%] h-[60%] rounded-full bg-indigo-500/10 dark:bg-indigo-600/10 blur-[120px]" />
      </div>

      <Navbar />

      <main>
        {currentView === 'dashboard' ? (
          <Dashboard onCompareClick={() => setCurrentView('comparison')} />
        ) : (
          <Comparison onBackClick={() => setCurrentView('dashboard')} />
        )}
      </main>
    </div>
  );
}

export default App;
