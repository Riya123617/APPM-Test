import { useState } from 'react'

export default function TaskItem({ task, onToggle, onDelete, onEdit }) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(task.text)

  function startEditing() {
    setDraft(task.text)
    setEditing(true)
  }

  function cancelEditing() {
    setDraft(task.text)
    setEditing(false)
  }

  function saveEdit() {
    if (onEdit(task.id, draft)) {
      setEditing(false)
    }
  }

  function handleKeyDown(event) {
    if (event.key === 'Enter') saveEdit()
    if (event.key === 'Escape') cancelEditing()
  }

  return (
    <li className={`task-item ${task.completed ? 'completed' : ''}`}>
      <label className="task-check">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
          aria-label={`Mark "${task.text}" as ${task.completed ? 'incomplete' : 'complete'}`}
        />
        <span className="checkmark" aria-hidden="true" />
      </label>

      {editing ? (
        <input
          className="task-edit-input"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={saveEdit}
          autoFocus
          aria-label="Edit task"
        />
      ) : (
        <span
          className="task-text"
          onDoubleClick={startEditing}
          title="Double-click to edit"
        >
          {task.text}
        </span>
      )}

      <div className="task-actions">
        {!editing && (
          <button
            type="button"
            className="btn btn-ghost btn-icon"
            onClick={startEditing}
            aria-label="Edit task"
          >
            ✎
          </button>
        )}
        <button
          type="button"
          className="btn btn-ghost btn-icon btn-danger"
          onClick={() => onDelete(task.id)}
          aria-label="Delete task"
        >
          ×
        </button>
      </div>
    </li>
  )
}
