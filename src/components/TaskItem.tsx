import type { JSX } from 'react'
import { Link, useLocation, useNavigate } from 'react-router'
import type { Task } from '../types/task'
import { useAuth } from '../hooks/useAuth'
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
  const { toggleTask, setDeletingTask } = useTaskContext()
  const { isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const handleToggle = () => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: location } })
      return
    }
    toggleTask(task.id)
  }

  const handleDelete = () => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: location } })
      return
    }
    setDeletingTask(task)
  }

  return (
    <li className={`task-item ${task.completed ? 'task-item--completed' : ''}`}>
      <div className="task-item__main">
        <input
          type="checkbox"
          className="task-item__checkbox"
          checked={task.completed}
          onChange={handleToggle}
          aria-label={task.completed ? 'Позначити як невиконане' : 'Позначити як виконане'}
        />

        <div className="task-item__content">
          <Link to={`/tasks/${task.id}`} className="task-item__title-link">
            <h3 className={`task-item__title ${task.completed ? 'task-item__title--completed' : ''}`}>
              {task.title}
            </h3>
          </Link>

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
        <Link to={`/tasks/${task.id}`} className="task-item__details-btn">
          Деталі
        </Link>
        <button
          type="button"
          className="task-item__delete-btn"
          onClick={handleDelete}
        >
          Видалити
        </button>
      </div>
    </li>
  )
}
