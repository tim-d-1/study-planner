import type { JSX } from 'react'
import type { TaskFilter } from '../types/task'

interface TaskFiltersProps {
  currentFilter: TaskFilter
  onFilterChange: (filter: TaskFilter) => void
}

export function TaskFilters({
  currentFilter,
  onFilterChange
}: TaskFiltersProps): JSX.Element {
  return (
    <div className="task-filters">
      <button
        type="button"
        className={`task-filters__btn ${
          currentFilter === 'all' ? 'task-filters__btn--active' : ''
        }`}
        onClick={() => onFilterChange('all')}
      >
        Всі
      </button>
      <button
        type="button"
        className={`task-filters__btn ${
          currentFilter === 'active' ? 'task-filters__btn--active' : ''
        }`}
        onClick={() => onFilterChange('active')}
      >
        Не виконані
      </button>
      <button
        type="button"
        className={`task-filters__btn ${
          currentFilter === 'completed' ? 'task-filters__btn--active' : ''
        }`}
        onClick={() => onFilterChange('completed')}
      >
        Виконані
      </button>
    </div>
  )
}
