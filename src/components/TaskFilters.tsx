import type { JSX } from 'react'
import { useTaskContext } from '../hooks/useTaskContext'
import './TaskFilters.scss'

export function TaskFilters(): JSX.Element {
  const { filter, setFilter, requestClearCompleted, resetTasks } = useTaskContext()

  return (
    <div className="task-filters">
      <div className="task-filters__group">
        <button
          type="button"
          className={`task-filters__btn ${
            filter === 'all' ? 'task-filters__btn--active' : ''
          }`}
          onClick={() => setFilter('all')}
        >
          Всі
        </button>
        <button
          type="button"
          className={`task-filters__btn ${
            filter === 'active' ? 'task-filters__btn--active' : ''
          }`}
          onClick={() => setFilter('active')}
        >
          Не виконані
        </button>
        <button
          type="button"
          className={`task-filters__btn ${
            filter === 'completed' ? 'task-filters__btn--active' : ''
          }`}
          onClick={() => setFilter('completed')}
        >
          Виконані
        </button>
      </div>

      <div className="task-filters__actions">
        <button
          type="button"
          className="task-filters__action-btn task-filters__action-btn--danger"
          onClick={requestClearCompleted}
        >
          Очистити виконані
        </button>
        <button
          type="button"
          className="task-filters__action-btn"
          onClick={resetTasks}
        >
          Скинути дані
        </button>
      </div>
    </div>
  )
}
