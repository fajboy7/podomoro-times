import { useState } from 'react';
import { AppProvider, useApp } from '@/context/AppContext';
import { TimerPage } from '@/pages/TimerPage';
import { StatsPage } from '@/pages/StatsPage';
import { TasksPage } from '@/pages/TasksPage';
import { SettingsPage } from '@/pages/SettingsPage';

type Page = 'timer' | 'stats' | 'tasks' | 'settings';

function Navigation({ currentPage, onPageChange }: { currentPage: Page; onPageChange: (page: Page) => void }) {
  const { currentTask } = useApp();
  
  const navItems: { id: Page; label: string }[] = [
    { id: 'timer', label: 'Timer' },
    { id: 'stats', label: 'Stats' },
    { id: 'tasks', label: 'Tasks' },
    { id: 'settings', label: 'Settings' }
  ];

  return (
    <header className="w-full border-b border-white/10 px-6 py-4 flex justify-between items-center bg-[#0a0a0a]">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-[#d41111] rounded-lg flex items-center justify-center">
          <span className="text-white font-bold text-xl">Z</span>
        </div>
        <span className="font-semibold text-lg tracking-tight text-white">ZenFocus</span>
        {currentTask && (
          <span className="hidden md:inline-flex items-center gap-2 ml-4 px-3 py-1 bg-white/5 rounded-full text-xs text-gray-400">
            <span className="w-2 h-2 bg-[#d41111] rounded-full animate-pulse" />
            {currentTask.title}
          </span>
        )}
      </div>
      
      {/* Navigation Menu */}
      <nav className="hidden md:flex gap-8 text-sm font-medium text-gray-400">
        {navItems.map(item => (
          <button
            key={item.id}
            onClick={() => onPageChange(item.id)}
            className={`pb-1 transition-colors ${
              currentPage === item.id
                ? 'text-white border-b-2 border-[#d41111]'
                : 'hover:text-white'
            }`}
          >
            {item.label}
          </button>
        ))}
      </nav>
      
      {/* Mobile Menu Button */}
      <div className="md:hidden">
        <select
          value={currentPage}
          onChange={(e) => onPageChange(e.target.value as Page)}
          className="bg-[#171717] border border-white/10 text-white text-sm rounded-lg px-3 py-2 focus:ring-[#d41111] focus:border-[#d41111]"
        >
          {navItems.map(item => (
            <option key={item.id} value={item.id}>{item.label}</option>
          ))}
        </select>
      </div>
      
      <div className="flex items-center gap-4">
        <button className="text-gray-400 hover:text-white p-2 transition-colors">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
        </button>
      </div>
    </header>
  );
}

function AppContent() {
  const [currentPage, setCurrentPage] = useState<Page>('timer');

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-gray-100 font-sans">
      <Navigation currentPage={currentPage} onPageChange={setCurrentPage} />
      
      <div className="animate-in fade-in duration-300">
        {currentPage === 'timer' && <TimerPage />}
        {currentPage === 'stats' && <StatsPage />}
        {currentPage === 'tasks' && <TasksPage />}
        {currentPage === 'settings' && <SettingsPage />}
      </div>
    </div>
  );
}

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;
