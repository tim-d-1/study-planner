import type { JSX } from 'react'
import type { Task } from '../types/task'

interface TaskItemProps {
  task: Task
  onToggle: (id: number) => void
  onDelete: (id: number) => void
}

const PRIORITY_LABELS: Record<Task['priority'], string> = {
  low: 'Низький',
  medium: 'Середній',
  high: 'Високий'
}

export function TaskItem({ task, onToggle, onDelete }: TaskItemProps): JSX.Element {
  return (
    <li
      className={`task-item ${task.completed ? 'task-item--completed' : ''}`}
    >
      <div className="task-item__main">
        <button
          type="button"
          className={`task-item__checkbox-btn ${
            task.completed ? 'task-item__checkbox-btn--checked' : ''
          }`}
          onClick={() => onToggle(task.id)}
          aria-label={task.completed ? 'Позначити як невиконане' : 'Позначити як виконане'}
        >
          {task.completed && (
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="20 6 9 17 4 12" />
            </svg>
          )}
        </button>

        <div className="task-item__content">
          <div className="task-item__header">
            <h3 className="task-item__title">{task.title}</h3>
          </div>

          {task.description && (
            <p className="task-item__description">{task.description}</p>
          )}

          <div className="task-item__meta">
            <span className="task-item__badge task-item__badge--category">
              {task.category}
            </span>
            <span
              className={`task-item__badge task-item__badge--priority-${task.priority}`}
            >
              {PRIORITY_LABELS[task.priority]}
            </span>
            <span
              className={`task-item__badge ${
                task.completed
                  ? 'task-item__badge--status-done'
                  : 'task-item__badge--status-active'
              }`}
            >
              {task.completed ? 'Виконано' : 'В процесі'}
            </span>
          </div>
        </div>
      </div>

      <div className="task-item__actions">
        <button
          type="button"
          className="task-item__delete-btn"
          onClick={() => onDelete(task.id)}
          title="Видалити завдання"
          aria-label="Видалити завдання"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3 6h18" />
            <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
            <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
            <line x1="10" y1="11" x2="10" y2="17" />
            <line x1="14" y1="11" x2="14" y2="17" />
          </svg>
        </button>
      </div>
    </li>
  )
}
