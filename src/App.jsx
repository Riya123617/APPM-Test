import { useMemo, useState } from 'react'
import TaskForm from './components/TaskForm.jsx'
import TaskList from './components/TaskList.jsx'
import { useTasks } from './hooks/useTasks.js'
import './App.css'

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'active', label: 'Active' },
  { id: 'completed', label: 'Done' },
]

function formatDate(date) {
  return date.toLocaleDateString(undefined, {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  })
}

export default function App() {
  const [filter, setFilter] = useState('all')
  const { tasks, activeCount, addTask, toggleTask, deleteTask, editTask, clearCompleted } =
    useTasks()

  const visibleTasks = useMemo(() => {
    if (filter === 'active') return tasks.filter((task) => !task.completed)
    if (filter === 'completed') return tasks.filter((task) => task.completed)
    return tasks
  }, [tasks, filter])

  const completedCount = tasks.length - activeCount
  const today = formatDate(new Date())

  return (
    <div className="app">
      <main className="card">
        <header className="header">
          <p className="date">{today}</p>
          <h1>Daily Tasks</h1>
          <p className="subtitle">
            {activeCount === 0
              ? 'All caught up — nice work!'
              : `${activeCount} task${activeCount === 1 ? '' : 's'} left for today`}
          </p>
        </header>

        <TaskForm onAdd={addTask} />

        <div className="filters" role="tablist" aria-label="Filter tasks">
          {FILTERS.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={filter === id}
              className={`filter-btn ${filter === id ? 'active' : ''}`}
              onClick={() => setFilter(id)}
            >
              {label}
            </button>
          ))}
        </div>

        <TaskList
          tasks={visibleTasks}
          onToggle={toggleTask}
          onDelete={deleteTask}
          onEdit={editTask}
        />

        {tasks.length > 0 && (
          <footer className="footer">
            <span className="footer-count">
              {activeCount} active · {completedCount} done
            </span>
            {completedCount > 0 && (
              <button type="button" className="btn btn-ghost" onClick={clearCompleted}>
                Clear completed
              </button>
            )}
          </footer>
        )}
      </main>
    </div>
  )
}
