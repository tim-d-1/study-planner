import type { JSX } from 'react'
import { useTaskContext } from '../hooks/useTaskContext'
import './Pagination.scss'

export function Pagination(): JSX.Element | null {
  const { page, totalPages, total, setPage, isLoading } = useTaskContext()

  if (totalPages <= 1) {
    return null
  }

  const handlePrev = () => {
    if (page > 1 && !isLoading) {
      setPage(page - 1)
    }
  }

  const handleNext = () => {
    if (page < totalPages && !isLoading) {
      setPage(page + 1)
    }
  }

  return (
    <nav className="pagination" aria-label="Пагінація списку завдань">
      <div className="pagination__info">
        Сторінка {page} з {totalPages} (Всього: {total})
      </div>

      <div className="pagination__controls">
        <button
          type="button"
          className="pagination__btn"
          disabled={page <= 1 || isLoading}
          onClick={handlePrev}
        >
          Попередня
        </button>

        <span className="pagination__btn pagination__btn--active">
          {page}
        </span>

        <button
          type="button"
          className="pagination__btn"
          disabled={page >= totalPages || isLoading}
          onClick={handleNext}
        >
          Наступна
        </button>
      </div>
    </nav>
  )
}
