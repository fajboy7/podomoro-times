# ZenFocus Pomodoro Timer

A minimalist Pomodoro Timer application built with React, TypeScript, Vite, and Express.

![ZenFocus Screenshot](https://via.placeholder.com/800x400/0a0a0a/d41111?text=ZenFocus+Pomodoro)

## Features

- **Timer Page**: Pomodoro, Short Break, and Long Break modes with start/pause/reset/skip controls
- **Stats Page**: Productivity dashboard with daily focus minutes chart, task distribution, and achievements
- **Tasks Page**: Task management with add/edit/complete functionality and pomodoro tracking
- **Settings Page**: Timer duration configuration, sound themes, and integrations

## Tech Stack

### Frontend
- React 19
- TypeScript
- Vite 7
- Tailwind CSS 3
- shadcn/ui components

### Backend
- Express.js
- Node.js
- CORS enabled
- JSON file-based data storage

## Getting Started

### Prerequisites
- Node.js 20+
- npm or yarn

### Installation

1. Clone or download the project:
```bash
cd /mnt/okcomputer/output/app
```

2. Install dependencies:
```bash
npm install
```

### Running the Application

#### Development Mode (Recommended)
Run both frontend and backend simultaneously:
```bash
npm run dev
```

This will start:
- Frontend: http://localhost:5173
- Backend API: http://localhost:3001

#### Run Frontend Only
```bash
npm run dev:client
```

#### Run Backend Only
```bash
npm run server
```

### Building for Production

```bash
npm run build
```

This creates a `dist` folder with the compiled frontend assets.

### Production Deployment

```bash
npm start
```

This runs the Express server which serves both the API and the static frontend files.

## Project Structure

```
├── server/
│   └── index.js          # Express backend server
├── src/
│   ├── context/
│   │   └── AppContext.tsx # Global state management
│   ├── hooks/
│   │   └── useTimer.ts    # Timer logic hook
│   ├── pages/
│   │   ├── TimerPage.tsx  # Main timer interface
│   │   ├── StatsPage.tsx  # Statistics dashboard
│   │   ├── TasksPage.tsx  # Task management
│   │   └── SettingsPage.tsx # App settings
│   ├── types/
│   │   └── index.ts       # TypeScript type definitions
│   ├── App.tsx            # Main app component
│   ├── index.css          # Global styles
│   └── main.tsx           # Entry point
├── dist/                  # Production build output
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/settings | Get user settings |
| PUT | /api/settings | Update settings |
| GET | /api/tasks | Get all tasks |
| POST | /api/tasks | Create new task |
| PUT | /api/tasks/:id | Update task |
| DELETE | /api/tasks/:id | Delete task |
| GET | /api/stats | Get statistics |
| POST | /api/sessions | Record session |
| DELETE | /api/stats/reset | Reset all stats |
| GET | /api/achievements | Get achievements |
| POST | /api/achievements/:id/unlock | Unlock achievement |

## Customization

### Timer Durations
Default durations:
- Pomodoro: 25 minutes
- Short Break: 5 minutes
- Long Break: 15 minutes

These can be changed in the Settings page.

### Theme Colors
The primary color is `#d41111` (red). To change it, update:
- `tailwind.config.js`
- `src/index.css`

## License

MIT License - feel free to use and modify as needed.

---

Built with ❤️ using React + TypeScript + Vite
"# podomoro-times" 
