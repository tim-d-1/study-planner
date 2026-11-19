import type { JSX } from 'react'
import type { Task } from '../types/task'
import { useTaskContext } from '../hooks/useTaskContext'
import './TaskItem.scss'

interface TaskItemProps {
  task: Task
}

const PRIORITY_LABELS: Record<Task['priority'], string> = {
  low: 'Низький',
  medium: 'Середній',
  high: 'Високий'
}

export function TaskItem({ task }: TaskItemProps): JSX.Element {
  const { toggleTask, startEdit, setDeletingTask, setSelectedTaskId } = useTaskContext()

  return (
    <li className={`task-item ${task.completed ? 'task-item--completed' : ''}`}>
      <div className="task-item__main">
        <input
          type="checkbox"
          className="task-item__checkbox"
          checked={task.completed}
          onChange={() => toggleTask(task.id)}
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

      <div className="task-item__actions">
        <button
          type="button"
          className="task-item__details-btn"
          onClick={() => setSelectedTaskId(task.id)}
        >
          Деталі
        </button>
        <button
          type="button"
          className="task-item__edit-btn"
          onClick={() => startEdit(task)}
        >
          Редагувати
        </button>
        <button
          type="button"
          className="task-item__delete-btn"
          onClick={() => setDeletingTask(task)}
        >
          Видалити
        </button>
      </div>
    </li>
  )
}
