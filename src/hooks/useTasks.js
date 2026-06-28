import { useCallback, useEffect, useState } from 'react'

const STORAGE_KEY = 'daily-tasks'

function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function saveTasks(tasks) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
}

export function useTasks() {
  const [tasks, setTasks] = useState(loadTasks)

  useEffect(() => {
    saveTasks(tasks)
  }, [tasks])

  const addTask = useCallback((text) => {
    const trimmed = text.trim()
    if (!trimmed) return false

    setTasks((prev) => [
      {
        id: crypto.randomUUID(),
        text: trimmed,
        completed: false,
        createdAt: Date.now(),
      },
      ...prev,
    ])
    return true
  }, [])

  const toggleTask = useCallback((id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    )
  }, [])

  const deleteTask = useCallback((id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id))
  }, [])

  const editTask = useCallback((id, text) => {
    const trimmed = text.trim()
    if (!trimmed) return false

    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, text: trimmed } : task)),
    )
    return true
  }, [])

  const clearCompleted = useCallback(() => {
    setTasks((prev) => prev.filter((task) => !task.completed))
  }, [])

  const activeCount = tasks.filter((task) => !task.completed).length

  return {
    tasks,
    activeCount,
    addTask,
    toggleTask,
    deleteTask,
    editTask,
    clearCompleted,
  }
}
