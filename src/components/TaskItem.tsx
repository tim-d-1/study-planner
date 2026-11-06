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
    <li className={`task-item ${task.completed ? 'task-item--completed' : ''}`}>
      <div className="task-item__main">
        <input
          type="checkbox"
          className="task-item__checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
          aria-label={task.completed ? 'Позначити як невиконане' : 'Позначити як виконане'}
        />

        <div className="task-item__content">
          <h3 className={`task-item__title ${task.completed ? 'task-item__title--completed' : ''}`}>
            {task.title}
          </h3>

          {task.description && (
            <p className="task-item__description">{task.description}</p>
          )}

          <div className="task-item__meta">
            <span className="task-item__category">Категорія: {task.category}</span>
            <span className="task-item__priority">Пріоритет: {PRIORITY_LABELS[task.priority]}</span>
            <span className="task-item__status">
              Статус: {task.completed ? 'Виконано' : 'Не виконано'}
            </span>
          </div>
        </div>
      </div>

      <button
        type="button"
        className="task-item__delete-btn"
        onClick={() => onDelete(task.id)}
      >
        Видалити
      </button>
    </li>
  )
}
