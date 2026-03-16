const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Data file path
const DATA_FILE = path.join(__dirname, 'data.json');

// Initialize data file if not exists
if (!fs.existsSync(DATA_FILE)) {
  const initialData = {
    settings: {
      pomodoroDuration: 25,
      shortBreakDuration: 5,
      longBreakDuration: 15,
      autoStartBreaks: true,
      soundTheme: 'digital',
      theme: 'dark',
      volume: 50
    },
    tasks: [],
    sessions: [],
    stats: {
      totalFocusTime: 0,
      totalSessions: 0,
      completedTasks: 0,
      currentStreak: 0,
      lastActiveDate: null
    },
    achievements: [
      { id: '10h-focused', name: '10h Focused', description: 'Complete 10 hours of focused work', unlocked: true, icon: 'clock' },
      { id: 'deep-diver', name: 'Deep Diver', description: 'Complete a 45-minute session', unlocked: true, icon: 'zap' },
      { id: '50h-master', name: '50h Master', description: 'Complete 50 hours of focused work', unlocked: false, icon: 'star' },
      { id: 'burner', name: 'Burner', description: 'Complete 5 sessions in a day', unlocked: false, icon: 'flame' },
      { id: 'social-bird', name: 'Social Bird', description: 'Share your progress', unlocked: false, icon: 'smile' },
      { id: 'scientist', name: 'Scientist', description: 'Complete 10 study sessions', unlocked: false, icon: 'beaker' }
    ]
  };
  fs.writeFileSync(DATA_FILE, JSON.stringify(initialData, null, 2));
}

// Helper function to read data
const readData = () => {
  return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
};

// Helper function to write data
const writeData = (data) => {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
};

// GET /api/settings - Get user settings
app.get('/api/settings', (req, res) => {
  const data = readData();
  res.json(data.settings);
});

// PUT /api/settings - Update user settings
app.put('/api/settings', (req, res) => {
  const data = readData();
  data.settings = { ...data.settings, ...req.body };
  writeData(data);
  res.json(data.settings);
});

// GET /api/tasks - Get all tasks
app.get('/api/tasks', (req, res) => {
  const data = readData();
  res.json(data.tasks);
});

// POST /api/tasks - Create a new task
app.post('/api/tasks', (req, res) => {
  const data = readData();
  const newTask = {
    id: Date.now().toString(),
    title: req.body.title,
    category: req.body.category || 'Work',
    estimatedPomodoros: req.body.estimatedPomodoros || 1,
    completedPomodoros: 0,
    completed: false,
    createdAt: new Date().toISOString()
  };
  data.tasks.push(newTask);
  writeData(data);
  res.status(201).json(newTask);
});

// PUT /api/tasks/:id - Update a task
app.put('/api/tasks/:id', (req, res) => {
  const data = readData();
  const taskIndex = data.tasks.findIndex(t => t.id === req.params.id);
  if (taskIndex === -1) {
    return res.status(404).json({ error: 'Task not found' });
  }
  data.tasks[taskIndex] = { ...data.tasks[taskIndex], ...req.body };
  writeData(data);
  res.json(data.tasks[taskIndex]);
});

// DELETE /api/tasks/:id - Delete a task
app.delete('/api/tasks/:id', (req, res) => {
  const data = readData();
  data.tasks = data.tasks.filter(t => t.id !== req.params.id);
  writeData(data);
  res.status(204).send();
});

// GET /api/stats - Get user statistics
app.get('/api/stats', (req, res) => {
  const data = readData();
  
  // Calculate daily stats for the last 7 days
  const dailyStats = [];
  for (let i = 6; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    const dateStr = date.toISOString().split('T')[0];
    
    const daySessions = data.sessions.filter(s => 
      s.startTime.startsWith(dateStr) && s.type === 'pomodoro'
    );
    const focusMinutes = daySessions.reduce((sum, s) => sum + (s.duration || 0), 0);
    
    dailyStats.push({
      date: dateStr,
      day: date.toLocaleDateString('en-US', { weekday: 'short' }),
      focusMinutes
    });
  }
  
  // Calculate task distribution
  const taskDistribution = {
    Work: data.tasks.filter(t => t.category === 'Work').length,
    Study: data.tasks.filter(t => t.category === 'Study').length,
    Personal: data.tasks.filter(t => t.category === 'Personal').length,
    Other: data.tasks.filter(t => !['Work', 'Study', 'Personal'].includes(t.category)).length
  };
  
  res.json({
    ...data.stats,
    dailyStats,
    taskDistribution,
    totalTasks: data.tasks.length,
    completedTasks: data.tasks.filter(t => t.completed).length
  });
});

// POST /api/sessions - Record a completed session
app.post('/api/sessions', (req, res) => {
  const data = readData();
  const session = {
    id: Date.now().toString(),
    type: req.body.type,
    duration: req.body.duration,
    startTime: req.body.startTime || new Date().toISOString(),
    taskId: req.body.taskId || null
  };
  data.sessions.push(session);
  
  // Update stats
  if (session.type === 'pomodoro') {
    data.stats.totalFocusTime += session.duration;
    data.stats.totalSessions += 1;
    
    // Update streak
    const today = new Date().toISOString().split('T')[0];
    if (data.stats.lastActiveDate !== today) {
      const lastDate = data.stats.lastActiveDate ? new Date(data.stats.lastActiveDate) : null;
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      
      if (lastDate && lastDate.toISOString().split('T')[0] === yesterday.toISOString().split('T')[0]) {
        data.stats.currentStreak += 1;
      } else {
        data.stats.currentStreak = 1;
      }
      data.stats.lastActiveDate = today;
    }
  }
  
  writeData(data);
  res.status(201).json(session);
});

// GET /api/achievements - Get all achievements
app.get('/api/achievements', (req, res) => {
  const data = readData();
  res.json(data.achievements);
});

// POST /api/achievements/:id/unlock - Unlock an achievement
app.post('/api/achievements/:id/unlock', (req, res) => {
  const data = readData();
  const achievement = data.achievements.find(a => a.id === req.params.id);
  if (achievement) {
    achievement.unlocked = true;
    achievement.unlockedAt = new Date().toISOString();
    writeData(data);
  }
  res.json(achievement);
});

// DELETE /api/stats/reset - Reset all statistics
app.delete('/api/stats/reset', (req, res) => {
  const data = readData();
  data.sessions = [];
  data.stats = {
    totalFocusTime: 0,
    totalSessions: 0,
    completedTasks: 0,
    currentStreak: 0,
    lastActiveDate: null
  };
  data.achievements.forEach(a => a.unlocked = false);
  writeData(data);
  res.status(204).send();
});

// Serve static files in production
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '../dist')));
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../dist/index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
