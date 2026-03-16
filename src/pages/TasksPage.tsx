import { useState } from 'react';
import { useApp } from '@/context/AppContext';

const categoryColors: Record<string, string> = {
  Work: 'bg-blue-900/30 text-blue-400 border-blue-800/50',
  Study: 'bg-purple-900/30 text-purple-400 border-purple-800/50',
  Personal: 'bg-emerald-900/30 text-emerald-400 border-emerald-800/50',
  Other: 'bg-gray-900/30 text-gray-400 border-gray-800/50'
};

export function TasksPage() {
  const { tasks, addTask, updateTask, deleteTask, setCurrentTask } = useApp();
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTask, setNewTask] = useState({
    title: '',
    category: 'Work',
    estimatedPomodoros: 1
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newTask.title.trim()) {
      addTask({
        title: newTask.title,
        category: newTask.category,
        estimatedPomodoros: newTask.estimatedPomodoros
      });
      setNewTask({ title: '', category: 'Work', estimatedPomodoros: 1 });
      setShowAddForm(false);
    }
  };

  const handleToggleComplete = (task: typeof tasks[0]) => {
    updateTask(task.id, { completed: !task.completed });
  };

  const handleClearCompleted = () => {
    tasks.filter(t => t.completed).forEach(t => deleteTask(t.id));
  };

  const incompleteTasks = tasks.filter(t => !t.completed);
  const completedTasks = tasks.filter(t => t.completed);
  
  const totalEstimatedPoms = tasks.reduce((sum, t) => sum + t.estimatedPomodoros, 0);
  const finishTime = new Date();
  finishTime.setMinutes(finishTime.getMinutes() + incompleteTasks.length * 25);

  return (
    <main className="max-w-4xl mx-auto p-6 space-y-8">
      {/* Task Summary */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-[#1e293b] p-4 rounded-lg border border-slate-800 shadow-lg">
          <p className="text-slate-400 text-sm">Estimated Poms</p>
          <p className="text-2xl font-bold text-[#d41111]">{totalEstimatedPoms}</p>
        </div>
        <div className="bg-[#1e293b] p-4 rounded-lg border border-slate-800 shadow-lg">
          <p className="text-slate-400 text-sm">Tasks Left</p>
          <p className="text-2xl font-bold text-white">{incompleteTasks.length}</p>
        </div>
        <div className="bg-[#1e293b] p-4 rounded-lg border border-slate-800 shadow-lg">
          <p className="text-slate-400 text-sm">Finish At</p>
          <p className="text-2xl font-bold text-white">
            {finishTime.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false })}
          </p>
        </div>
      </section>

      {/* Add Task Form */}
      <section className="bg-[#1e293b] border border-slate-800 p-6 rounded-lg shadow-xl">
        {!showAddForm ? (
          <button
            onClick={() => setShowAddForm(true)}
            className="w-full flex items-center justify-center gap-2 p-4 border-2 border-dashed border-slate-700 rounded-lg text-slate-400 hover:border-[#d41111] hover:text-[#d41111] transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add New Task
          </button>
        ) : (
          <form onSubmit={handleSubmit}>
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2 text-white">
              <svg className="w-5 h-5 text-[#d41111]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Add New Task
            </h2>
            <div className="space-y-4">
              <input
                type="text"
                value={newTask.title}
                onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                placeholder="What are you working on?"
                className="w-full bg-slate-900 border-slate-700 rounded-lg p-3 focus:ring-[#d41111] focus:border-[#d41111] text-slate-100"
                autoFocus
              />
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-center gap-2">
                  <span className="text-sm text-slate-400">Est Pomodoros:</span>
                  <input
                    type="number"
                    min="1"
                    max="10"
                    value={newTask.estimatedPomodoros}
                    onChange={(e) => setNewTask({ ...newTask, estimatedPomodoros: Number(e.target.value) })}
                    className="w-20 bg-slate-900 border-slate-700 rounded-lg p-2 focus:ring-[#d41111] focus:border-[#d41111] text-white"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-slate-400">Category:</span>
                  <select
                    value={newTask.category}
                    onChange={(e) => setNewTask({ ...newTask, category: e.target.value })}
                    className="bg-slate-900 border-slate-700 rounded-lg p-2 text-sm focus:ring-[#d41111] focus:border-[#d41111] text-white"
                  >
                    <option>Work</option>
                    <option>Study</option>
                    <option>Personal</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="ml-auto flex gap-2">
                  <button
                    type="button"
                    onClick={() => setShowAddForm(false)}
                    className="px-4 py-2 text-slate-400 hover:text-white transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2 bg-[#d41111] hover:bg-[#b00e0e] text-white font-semibold rounded-lg transition-all shadow-lg shadow-[#d41111]/20"
                  >
                    Save Task
                  </button>
                </div>
              </div>
            </div>
          </form>
        )}
      </section>

      {/* Task List */}
      <section className="space-y-3">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-white">Today's Tasks</h2>
          {completedTasks.length > 0 && (
            <button
              onClick={handleClearCompleted}
              className="text-sm text-slate-400 hover:text-[#d41111] transition-colors"
            >
              Clear Completed
            </button>
          )}
        </div>

        {/* Incomplete Tasks */}
        <div className="space-y-2">
          {incompleteTasks.map(task => (
            <div
              key={task.id}
              className="group flex items-center bg-[#1e293b] border border-slate-800 p-4 rounded-lg hover:border-slate-600 transition-all shadow-sm"
            >
              <div className="drag-handle p-2 text-slate-600 group-hover:text-slate-400 mr-2 cursor-grab active:cursor-grabbing">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8h16M4 16h16" />
                </svg>
              </div>
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => handleToggleComplete(task)}
                className="w-6 h-6 rounded border-slate-700 bg-slate-800 text-[#d41111] focus:ring-[#d41111] mr-4"
              />
              <div className="flex-grow">
                <div className="flex items-center gap-3">
                  <span className="font-medium text-slate-100">{task.title}</span>
                  <span className={`px-2 py-0.5 text-xs rounded-full border ${categoryColors[task.category] || categoryColors.Other}`}>
                    {task.category}
                  </span>
                </div>
                {/* Pomodoro Counter Visuals */}
                <div className="flex gap-1 mt-2">
                  {Array.from({ length: task.estimatedPomodoros }).map((_, i) => (
                    <span key={i} className={i < task.completedPomodoros ? 'text-[#d41111]' : 'text-slate-700'}>
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12,2C11.5,2 11,2.5 11,3C11,3.5 11.5,4 12,4C14.5,4 17,4.5 19,6C18.5,5.5 17.5,5 16,5C14.5,5 13.5,5.5 13,6C12.5,5.5 11.5,5 10,5C8.5,5 7.5,5.5 7,6C9,4.5 11.5,4 14,4C14.5,4 15,3.5 15,3C15,2.5 14.5,2 14,2H12ZM12,6C7.58,6 4,9.58 4,14C4,18.42 7.58,22 12,22C16.42,22 20,18.42 20,14C20,9.58 16.42,6 12,6Z" />
                      </svg>
                    </span>
                  ))}
                  <span className="text-xs text-slate-500 ml-1">
                    {task.completedPomodoros}/{task.estimatedPomodoros}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setCurrentTask(task)}
                  className="p-2 text-slate-600 hover:text-[#d41111] opacity-0 group-hover:opacity-100 transition-opacity"
                  title="Focus on this task"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </button>
                <button
                  onClick={() => deleteTask(task.id)}
                  className="p-2 text-slate-600 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Completed Tasks */}
        {completedTasks.length > 0 && (
          <div className="space-y-2 mt-6">
            <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Completed</h3>
            {completedTasks.map(task => (
              <div
                key={task.id}
                className="group flex items-center bg-[#1e293b]/50 border border-slate-800 p-4 rounded-lg opacity-70"
              >
                <div className="drag-handle p-2 text-slate-700 mr-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8h16M4 16h16" />
                  </svg>
                </div>
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => handleToggleComplete(task)}
                  className="w-6 h-6 rounded border-slate-700 bg-slate-800 text-[#d41111] focus:ring-[#d41111] mr-4"
                />
                <div className="flex-grow">
                  <div className="flex items-center gap-3">
                    <span className="font-medium text-slate-500 line-through">{task.title}</span>
                    <span className={`px-2 py-0.5 text-xs rounded-full border opacity-50 ${categoryColors[task.category] || categoryColors.Other}`}>
                      {task.category}
                    </span>
                  </div>
                  <div className="flex gap-1 mt-2">
                    <span className="text-[#d41111]/50">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12,2C11.5,2 11,2.5 11,3C11,3.5 11.5,4 12,4C14.5,4 17,4.5 19,6C18.5,5.5 17.5,5 16,5C14.5,5 13.5,5.5 13,6C12.5,5.5 11.5,5 10,5C8.5,5 7.5,5.5 7,6C9,4.5 11.5,4 14,4C14.5,4 15,3.5 15,3C15,2.5 14.5,2 14,2H12ZM12,6C7.58,6 4,9.58 4,14C4,18.42 7.58,22 12,22C16.42,22 20,18.42 20,14C20,9.58 16.42,6 12,6Z" />
                      </svg>
                    </span>
                    <span className="text-xs text-slate-600 ml-1">{task.completedPomodoros}/{task.estimatedPomodoros}</span>
                  </div>
                </div>
                <button
                  onClick={() => deleteTask(task.id)}
                  className="p-2 text-slate-700 hover:text-red-400"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            ))}
          </div>
        )}

        {tasks.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
            <p className="text-slate-500">No tasks yet. Add your first task above!</p>
          </div>
        )}
      </section>

      {/* Footer */}
      <footer className="text-center text-slate-500 text-sm pt-8">
        <p>© 2023 PomoTask Management. Stay focused, one tomato at a time.</p>
      </footer>
    </main>
  );
}
