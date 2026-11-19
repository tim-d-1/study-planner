import type { JSX } from 'react'
import { useTaskContext } from '../hooks/useTaskContext'
import './TaskFilters.scss'

export function TaskFilters(): JSX.Element {
  const { filter, setFilter, searchQuery, setSearchQuery } = useTaskContext()

  return (
    <div className="task-filters">
      <div className="task-filters__search">
        <input
          type="text"
          className="task-filters__search-input"
          placeholder="Пошук завдань через REST API..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <div className="task-filters__row">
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
      </div>
    </div>
  )
}
