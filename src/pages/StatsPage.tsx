import { useEffect, useRef } from 'react';
import { useApp } from '@/context/AppContext';

const achievementIcons: Record<string, React.ReactNode> = {
  clock: (
    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  zap: (
    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
  ),
  star: (
    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
    </svg>
  ),
  flame: (
    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.99 7.99 0 0120 13a7.98 7.98 0 01-2.343 5.657z" />
    </svg>
  ),
  smile: (
    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  beaker: (
    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
    </svg>
  )
};

function DonutChart({ data }: { data: Record<string, number> }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  const total = Object.values(data).reduce((sum, val) => sum + val, 0);
  const colors: Record<string, string> = {
    Work: '#d41111',
    Study: '#f87171',
    Personal: '#450a0a',
    Other: '#7f1d1d'
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const outerRadius = 80;
    const innerRadius = 60;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    let startAngle = -0.5 * Math.PI;
    
    Object.entries(data).forEach(([key, value]) => {
      if (value === 0) return;
      const sliceAngle = (value / total) * 2 * Math.PI;
      
      ctx.beginPath();
      ctx.arc(centerX, centerY, outerRadius, startAngle, startAngle + sliceAngle);
      ctx.arc(centerX, centerY, innerRadius, startAngle + sliceAngle, startAngle, true);
      ctx.closePath();
      
      ctx.fillStyle = colors[key] || '#666';
      ctx.fill();
      
      startAngle += sliceAngle;
    });
  }, [data, total]);

  if (total === 0) {
    return (
      <div className="relative flex items-center justify-center h-[200px]">
        <div className="absolute text-center">
          <span className="block text-2xl font-bold text-gray-400">0</span>
          <span className="text-xs text-gray-500">Tasks</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex items-center justify-center">
      <canvas ref={canvasRef} width={200} height={200} />
      <div className="absolute text-center">
        <span className="block text-2xl font-bold">{total}</span>
        <span className="text-xs text-gray-400">Tasks</span>
      </div>
    </div>
  );
}

export function StatsPage() {
  const { stats, achievements, fetchStats } = useApp();

  useEffect(() => {
    fetchStats();
  }, []);

  if (!stats) {
    return (
      <div className="flex items-center justify-center h-[calc(100vh-80px)]">
        <div className="text-gray-500">Loading stats...</div>
      </div>
    );
  }

  const formatTime = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours > 0) {
      return `${hours}h ${mins}m`;
    }
    return `${mins}m`;
  };

  const maxFocusMinutes = Math.max(...stats.dailyStats.map(d => d.focusMinutes), 1);

  return (
    <main className="max-w-7xl mx-auto px-4 md:px-8 py-8 space-y-8">
      {/* Header */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white">Productivity Dashboard</h1>
          <p className="text-gray-400 mt-1">Track your focus sessions and achievements.</p>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm font-medium text-gray-400">
            Current Streak: <span className="text-[#d41111] font-bold">{stats.currentStreak} Days</span>
          </span>
          <button className="bg-[#d41111] hover:bg-[#b91c1c] text-white px-4 py-2 rounded-lg transition-colors duration-200 font-medium">
            Start Session
          </button>
        </div>
      </header>

      {/* Summary Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Daily Focus Card */}
        <div className="bg-[#1e1e1e] border border-[#2d2d2d] rounded-lg p-6 flex flex-col justify-between">
          <div>
            <p className="text-sm text-gray-400 uppercase tracking-wider font-semibold">Today's Focus</p>
            <h2 className="text-4xl font-bold mt-2 text-white">
              {formatTime(stats.dailyStats[stats.dailyStats.length - 1]?.focusMinutes || 0)}
            </h2>
          </div>
          <div className="mt-4 flex items-center text-green-500 text-sm">
            <span>Keep going!</span>
          </div>
        </div>

        {/* Weekly Focus Card */}
        <div className="bg-[#1e1e1e] border border-[#2d2d2d] rounded-lg p-6 flex flex-col justify-between">
          <div>
            <p className="text-sm text-gray-400 uppercase tracking-wider font-semibold">Weekly Total</p>
            <h2 className="text-4xl font-bold mt-2 text-white">{formatTime(stats.totalFocusTime)}</h2>
          </div>
          <div className="mt-4 flex items-center text-green-500 text-sm">
            <span>Total focus time</span>
          </div>
        </div>

        {/* Completed Tasks Card */}
        <div className="bg-[#1e1e1e] border border-[#2d2d2d] rounded-lg p-6 flex flex-col justify-between">
          <div>
            <p className="text-sm text-gray-400 uppercase tracking-wider font-semibold">Tasks Done</p>
            <h2 className="text-4xl font-bold mt-2 text-white">{stats.completedTasks}</h2>
          </div>
          <div className="mt-4 flex items-center text-gray-400 text-sm">
            <span>Target: {stats.totalTasks} / week</span>
          </div>
        </div>

        {/* Avg Session Card */}
        <div className="bg-[#1e1e1e] border border-[#2d2d2d] rounded-lg p-6 flex flex-col justify-between border-l-4 border-l-[#d41111]">
          <div>
            <p className="text-sm text-gray-400 uppercase tracking-wider font-semibold">Total Sessions</p>
            <h2 className="text-4xl font-bold mt-2 text-white">{stats.totalSessions}</h2>
          </div>
          <div className="mt-4 flex items-center text-[#d41111] text-sm">
            <span>Deep Focus Mode</span>
          </div>
        </div>
      </section>

      {/* Charts Section */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Bar Chart: Focus Minutes */}
        <div className="bg-[#1e1e1e] border border-[#2d2d2d] rounded-lg p-6 lg:col-span-2">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-semibold text-white">Focus Minutes Per Day</h3>
            <select className="bg-[#3d3d3d] border-none text-sm rounded-lg text-white focus:ring-[#d41111]">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
            </select>
          </div>
          <div className="h-64 flex items-end justify-between gap-2 pt-4 px-2">
            {stats.dailyStats.map((day, index) => (
              <div key={index} className="flex-1 flex flex-col items-center gap-2 group">
                <div
                  className="w-full bg-[#450a0a] group-hover:bg-[#d41111] transition-colors duration-300 rounded-t-sm"
                  style={{ height: `${(day.focusMinutes / maxFocusMinutes) * 100}%`, minHeight: day.focusMinutes > 0 ? '4px' : '0' }}
                />
                <span className="text-xs text-gray-500">{day.day}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Donut Chart: Task Distribution */}
        <div className="bg-[#1e1e1e] border border-[#2d2d2d] rounded-lg p-6">
          <h3 className="text-xl font-semibold text-white mb-8">Task Distribution</h3>
          <DonutChart data={stats.taskDistribution} />
          {/* Legend */}
          <div className="mt-8 space-y-2">
            {Object.entries(stats.taskDistribution).map(([key, value]) => {
              const colors: Record<string, string> = {
                Work: 'bg-[#d41111]',
                Study: 'bg-red-400',
                Personal: 'bg-red-900',
                Other: 'bg-red-800'
              };
              const total = Object.values(stats.taskDistribution).reduce((sum, v) => sum + v, 0);
              const percentage = total > 0 ? Math.round((value / total) * 100) : 0;
              return (
                <div key={key} className="flex items-center justify-between text-sm">
                  <div className="flex items-center">
                    <span className={`w-3 h-3 ${colors[key] || 'bg-gray-500'} rounded-full mr-2`} />
                    <span className="text-gray-300">{key}</span>
                  </div>
                  <span className="font-semibold text-white">{percentage}%</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="space-y-4">
        <h3 className="text-xl font-semibold text-white">Achievement Badges</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {achievements.map(achievement => (
            <div
              key={achievement.id}
              className={`bg-[#1e1e1e] border rounded-lg p-4 flex flex-col items-center text-center ${
                achievement.unlocked ? 'border-[#d41111] opacity-100' : 'border-[#2d2d2d] opacity-40'
              }`}
            >
              <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-3 ${
                achievement.unlocked ? 'bg-[#450a0a] text-[#d41111]' : 'bg-[#3d3d3d] text-gray-500'
              }`}>
                {achievementIcons[achievement.icon] || achievementIcons.clock}
              </div>
              <span className={`text-xs font-bold uppercase mb-1 ${
                achievement.unlocked ? 'text-[#d41111]' : 'text-gray-500'
              }`}>
                {achievement.unlocked ? 'UNLOCKED' : 'LOCKED'}
              </span>
              <p className="text-sm font-semibold text-white">{achievement.name}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
