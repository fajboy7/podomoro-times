import { useState, useEffect } from 'react';
import { useApp } from '@/context/AppContext';

const soundOptions = [
  { value: 'digital', label: 'Digital Alarm (Default)' },
  { value: 'bell', label: 'Church Bell' },
  { value: 'chime', label: 'Lo-Fi Chime' },
  { value: 'birds', label: 'Bird Songs' },
  { value: 'none', label: 'No Sound' }
];

export function SettingsPage() {
  const { settings, updateSettings, resetStats } = useApp();
  const [localSettings, setLocalSettings] = useState(settings);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setLocalSettings(settings);
  }, [settings]);

  const handleSave = async () => {
    await updateSettings(localSettings);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleSliderChange = (key: keyof typeof localSettings, value: number) => {
    setLocalSettings(prev => ({ ...prev, [key]: value }));
  };

  const handleToggleChange = (key: keyof typeof localSettings) => {
    setLocalSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSelectChange = (key: keyof typeof localSettings, value: string) => {
    setLocalSettings(prev => ({ ...prev, [key]: value }));
  };

  const handleResetData = async () => {
    if (confirm('Are you sure you want to reset all statistics? This action cannot be undone.')) {
      await resetStats();
      alert('All statistics have been reset.');
    }
  };

  return (
    <main className="max-w-3xl mx-auto px-4 py-12 lg:py-20">
      {/* Header */}
      <header className="mb-10 flex items-center justify-between border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white">Settings</h1>
          <p className="mt-2 text-slate-400">Manage your productivity preferences and integrations.</p>
        </div>
        <button
          onClick={handleSave}
          className={`font-semibold py-2 px-6 rounded-lg transition-colors duration-200 ${
            saved
              ? 'bg-green-600 text-white'
              : 'bg-[#d41111] hover:bg-red-700 text-white'
          }`}
        >
          {saved ? 'Saved!' : 'Save Changes'}
        </button>
      </header>

      <div className="space-y-12">
        {/* Timer Configuration */}
        <section>
          <h2 className="text-xl font-semibold mb-6 flex items-center text-white">
            <svg className="w-5 h-5 mr-2 text-[#d41111]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Timer Durations
          </h2>
          <div className="space-y-8 bg-slate-900/50 p-6 rounded-lg border border-slate-800">
            {/* Pomodoro Slider */}
            <div>
              <div className="flex justify-between mb-2">
                <label className="text-sm font-medium text-slate-300">Pomodoro Focus</label>
                <span className="text-[#d41111] font-bold">{localSettings.pomodoroDuration} min</span>
              </div>
              <input
                type="range"
                min="1"
                max="60"
                value={localSettings.pomodoroDuration}
                onChange={(e) => handleSliderChange('pomodoroDuration', Number(e.target.value))}
                className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-[#d41111]"
              />
            </div>

            {/* Short Break Slider */}
            <div>
              <div className="flex justify-between mb-2">
                <label className="text-sm font-medium text-slate-300">Short Break</label>
                <span className="text-[#d41111] font-bold">{localSettings.shortBreakDuration} min</span>
              </div>
              <input
                type="range"
                min="1"
                max="15"
                value={localSettings.shortBreakDuration}
                onChange={(e) => handleSliderChange('shortBreakDuration', Number(e.target.value))}
                className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-[#d41111]"
              />
            </div>

            {/* Long Break Slider */}
            <div>
              <div className="flex justify-between mb-2">
                <label className="text-sm font-medium text-slate-300">Long Break</label>
                <span className="text-[#d41111] font-bold">{localSettings.longBreakDuration} min</span>
              </div>
              <input
                type="range"
                min="1"
                max="45"
                value={localSettings.longBreakDuration}
                onChange={(e) => handleSliderChange('longBreakDuration', Number(e.target.value))}
                className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-[#d41111]"
              />
            </div>

            {/* Auto-start Breaks Toggle */}
            <div className="flex items-center justify-between pt-4 border-t border-slate-800">
              <label className="text-sm font-medium text-slate-300" htmlFor="auto-start">
                Auto-start Breaks
              </label>
              <div className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  id="auto-start"
                  checked={localSettings.autoStartBreaks}
                  onChange={() => handleToggleChange('autoStartBreaks')}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#d41111]" />
              </div>
            </div>
          </div>
        </section>

        {/* Sound & Theme Section */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Sound Selection */}
          <div className="space-y-4">
            <h2 className="text-xl font-semibold flex items-center text-white">
              <svg className="w-5 h-5 mr-2 text-[#d41111]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
              </svg>
              Timer Notification
            </h2>
            <div className="bg-slate-900/50 p-6 rounded-lg border border-slate-800 h-full">
              <label className="block text-sm font-medium text-slate-400 mb-2">End of Session Sound</label>
              <select
                value={localSettings.soundTheme}
                onChange={(e) => handleSelectChange('soundTheme', e.target.value)}
                className="w-full bg-slate-800 border-slate-700 text-white rounded-lg focus:ring-[#d41111] focus:border-[#d41111] transition-all p-2"
              >
                {soundOptions.map(option => (
                  <option key={option.value} value={option.value}>{option.label}</option>
                ))}
              </select>
              
              {/* Volume Slider */}
              <div className="mt-4">
                <div className="flex justify-between mb-2">
                  <label className="text-sm font-medium text-slate-400">Volume</label>
                  <span className="text-[#d41111] font-bold">{localSettings.volume}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={localSettings.volume}
                  onChange={(e) => handleSliderChange('volume', Number(e.target.value))}
                  className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-[#d41111]"
                />
              </div>
            </div>
          </div>

          {/* Theme Selection */}
          <div className="space-y-4">
            <h2 className="text-xl font-semibold flex items-center text-white">
              <svg className="w-5 h-5 mr-2 text-[#d41111]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
              </svg>
              Theme Preference
            </h2>
            <div className="bg-slate-900/50 p-6 rounded-lg border border-slate-800 flex gap-4">
              <button
                onClick={() => handleSelectChange('theme', 'light')}
                className={`flex-1 flex flex-col items-center gap-2 p-3 rounded-lg transition-all ${
                  localSettings.theme === 'light'
                    ? 'bg-slate-800 border-2 border-[#d41111] ring-1 ring-[#d41111] ring-opacity-50'
                    : 'bg-slate-800 border-2 border-slate-700 hover:border-slate-500'
                }`}
              >
                <div className="w-full h-8 bg-slate-100 rounded-sm" />
                <span className="text-xs text-gray-300">Light</span>
              </button>
              <button
                onClick={() => handleSelectChange('theme', 'dark')}
                className={`flex-1 flex flex-col items-center gap-2 p-3 rounded-lg transition-all ${
                  localSettings.theme === 'dark'
                    ? 'bg-slate-800 border-2 border-[#d41111] ring-1 ring-[#d41111] ring-opacity-50'
                    : 'bg-slate-800 border-2 border-slate-700 hover:border-slate-500'
                }`}
              >
                <div className="w-full h-8 bg-slate-900 rounded-sm" />
                <span className="text-xs text-gray-300">Dark</span>
              </button>
              <button
                onClick={() => handleSelectChange('theme', 'custom')}
                className={`flex-1 flex flex-col items-center gap-2 p-3 rounded-lg transition-all ${
                  localSettings.theme === 'custom'
                    ? 'bg-slate-800 border-2 border-[#d41111] ring-1 ring-[#d41111] ring-opacity-50'
                    : 'bg-slate-800 border-2 border-slate-700 hover:border-slate-500'
                }`}
              >
                <div className="w-full h-8 bg-[#d41111] rounded-sm" />
                <span className="text-xs text-gray-300">Custom</span>
              </button>
            </div>
          </div>
        </section>

        {/* Integrations Section */}
        <section>
          <h2 className="text-xl font-semibold mb-6 flex items-center text-white">
            <svg className="w-5 h-5 mr-2 text-[#d41111]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z" />
            </svg>
            Integrations
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Google Calendar Integration */}
            <div className="flex items-center justify-between p-4 bg-slate-900/50 rounded-lg border border-slate-800">
              <div className="flex items-center gap-4">
                <div className="p-2 bg-white rounded-lg">
                  <svg className="w-6 h-6 text-[#4285F4]" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 14h-5v-2h5v2zm5-4H7v-2h10v2zm0-4H7V7h10v2z" />
                  </svg>
                </div>
                <div>
                  <p className="font-medium text-white">Google Calendar</p>
                  <p className="text-xs text-slate-400">Sync focus sessions</p>
                </div>
              </div>
              <button className="text-sm font-semibold text-[#d41111] hover:text-red-400 transition-colors">
                Connect
              </button>
            </div>

            {/* Spotify Integration */}
            <div className="flex items-center justify-between p-4 bg-slate-900/50 rounded-lg border border-slate-800">
              <div className="flex items-center gap-4">
                <div className="p-2 bg-[#1DB954] rounded-lg">
                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.5 17.3c-.2.3-.6.4-.9.2-2.5-1.5-5.6-1.9-9.3-1-.3.1-.7-.1-.8-.4-.1-.3.1-.7.4-.8 4.1-1 7.6-.5 10.4 1.2.3.2.4.6.2.9zm1.5-3.3c-.3.4-.8.5-1.1.3-2.9-1.8-7.3-2.3-10.7-1.2-.5.1-.9-.1-1.1-.6-.1-.4.1-.9.6-1.1 4-1.2 8.9-.7 12.3 1.4.3.2.4.8.2 1.2zm.1-3.4c-3.5-2.1-9.3-2.3-12.7-1.3-.5.1-1.1-.2-1.2-.7-.1-.5.2-1.1.7-1.2 4-1.2 10.5-1 14.5 1.4.5.3.6.9.3 1.4-.3.4-.9.6-1.4.3z" />
                  </svg>
                </div>
                <div>
                  <p className="font-medium text-white">Spotify</p>
                  <p className="text-xs text-slate-400">Play focus playlists</p>
                </div>
              </div>
              <button className="text-sm font-semibold text-[#d41111] hover:text-red-400 transition-colors">
                Connect
              </button>
            </div>
          </div>
        </section>

        {/* Danger Zone */}
        <section className="pt-8 border-t border-slate-800">
          <h2 className="text-lg font-semibold text-red-500 mb-4 uppercase tracking-wider text-xs">
            Danger Zone
          </h2>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 bg-red-950/20 border border-red-900/50 rounded-lg">
            <div>
              <p className="font-medium text-red-200">Reset all statistics</p>
              <p className="text-sm text-red-300/60">This action will permanently delete your session history.</p>
            </div>
            <button
              onClick={handleResetData}
              className="px-4 py-2 border border-red-800 text-red-400 hover:bg-red-900/30 rounded-lg text-sm font-semibold transition-all"
            >
              Reset Data
            </button>
          </div>
        </section>
      </div>

      {/* Footer Links */}
      <footer className="mt-16 text-center text-slate-500 text-sm">
        <div className="flex justify-center gap-6 mb-4">
          <a href="#" className="hover:text-[#d41111]">Terms of Service</a>
          <a href="#" className="hover:text-[#d41111]">Privacy Policy</a>
          <a href="#" className="hover:text-[#d41111]">Help Center</a>
        </div>
        <p>© 2023 Pomodoro Focus Pro. All rights reserved.</p>
      </footer>
    </main>
  );
}
