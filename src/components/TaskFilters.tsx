import type { JSX, ChangeEvent } from 'react'
import type { TaskFilter } from '../types/task'

interface TaskFiltersProps {
  currentFilter: TaskFilter
  onFilterChange: (filter: TaskFilter) => void
  totalCount: number
  completedCount: number
  activeCount: number
  searchQuery: string
  onSearchChange: (query: string) => void
  sortByPriority: boolean
  onToggleSortByPriority: () => void
  onClearCompleted: () => void
}

export function TaskFilters({
  currentFilter,
  onFilterChange,
  totalCount,
  completedCount,
  activeCount,
  searchQuery,
  onSearchChange,
  sortByPriority,
  onToggleSortByPriority,
  onClearCompleted
}: TaskFiltersProps): JSX.Element {
  const handleSearchInput = (e: ChangeEvent<HTMLInputElement>) => {
    onSearchChange(e.target.value)
  }

  return (
    <div className="task-filters">
      <div className="task-filters__row">
        <div className="task-filters__buttons">
          <button
            type="button"
            className={`task-filters__btn ${
              currentFilter === 'all' ? 'task-filters__btn--active' : ''
            }`}
            onClick={() => onFilterChange('all')}
          >
            Всі
            <span className="task-filters__badge">{totalCount}</span>
          </button>
          <button
            type="button"
            className={`task-filters__btn ${
              currentFilter === 'active' ? 'task-filters__btn--active' : ''
            }`}
            onClick={() => onFilterChange('active')}
          >
            Не виконані
            <span className="task-filters__badge">{activeCount}</span>
          </button>
          <button
            type="button"
            className={`task-filters__btn ${
              currentFilter === 'completed' ? 'task-filters__btn--active' : ''
            }`}
            onClick={() => onFilterChange('completed')}
          >
            Виконані
            <span className="task-filters__badge">{completedCount}</span>
          </button>
        </div>

        <div className="task-filters__controls">
          <div className="task-filters__search-wrapper">
            <svg
              className="task-filters__search-icon"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <input
              type="text"
              className="task-filters__search-input"
              placeholder="Пошук завдань..."
              value={searchQuery}
              onChange={handleSearchInput}
            />
          </div>

          <button
            type="button"
            className={`task-filters__toggle-btn ${
              sortByPriority ? 'task-filters__toggle-btn--active' : ''
            }`}
            onClick={onToggleSortByPriority}
            title="Сортувати за пріоритетом"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m3 16 4 4 4-4" />
              <path d="M7 20V4" />
              <path d="m21 8-4-4-4 4" />
              <path d="M17 4v16" />
            </svg>
            Пріоритет
          </button>

          {completedCount > 0 && (
            <button
              type="button"
              className="task-filters__clear-btn"
              onClick={onClearCompleted}
            >
              <svg
                width="14"
                height="14"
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
              </svg>
              Очистити виконані
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
