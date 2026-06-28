# Daily Tasks

A simple daily task manager built with React and Vite. Tasks are saved in your browser's local storage, so they persist between visits.

## Features

- Add, complete, edit, and delete tasks
- Filter by all, active, or completed
- Clear all completed tasks at once
- Responsive layout for desktop and mobile

## Getting started

You'll need **Node.js** (v18+) and **Xcode Command Line Tools** (for git) installed on your Mac.

1. Install Xcode Command Line Tools (if prompted):

   ```bash
   xcode-select --install
   ```

2. Install Node.js from [nodejs.org](https://nodejs.org/) or via Homebrew:

   ```bash
   brew install node
   ```

3. Install dependencies and start the dev server:

   ```bash
   cd ~/Projects/daily-tasks
   npm install
   npm run dev
   ```

4. Open the URL shown in the terminal (usually `http://localhost:5173`).

## Scripts

| Command         | Description              |
| --------------- | ------------------------ |
| `npm run dev`     | Start development server |
| `npm run build`   | Build for production     |
| `npm run preview` | Preview production build |
