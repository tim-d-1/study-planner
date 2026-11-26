import type { JSX } from 'react'
import { useTaskContext } from '../hooks/useTaskContext'
import './ConfirmDeleteModal.scss'

export function ConfirmDeleteModal(): JSX.Element | null {
  const { deletingTask, setDeletingTask, confirmDelete } = useTaskContext()

  if (!deletingTask) {
    return null
  }

  const handleClose = () => {
    setDeletingTask(null)
  }

  const handleConfirm = () => {
    confirmDelete(deletingTask.id)
  }

  return (
    <div className="modal-backdrop" onClick={handleClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-content__header">
          <h2 className="modal-content__title">Підтвердження видалення</h2>
          <button
            type="button"
            className="modal-content__close-btn"
            onClick={handleClose}
            aria-label="Закрити"
          >
            ×
          </button>
        </div>

        <div className="modal-content__body">
          <p>
            Ви впевнені, що бажаєте видалити завдання{' '}
            <strong>«{deletingTask.title}»</strong> через REST API?
          </p>
        </div>

        <div className="modal-content__footer">
          <button
            type="button"
            className="modal-content__btn"
            onClick={handleClose}
          >
            Скасувати
          </button>
          <button
            type="button"
            className="modal-content__btn modal-content__btn--danger"
            onClick={handleConfirm}
          >
            Видалити
          </button>
        </div>
      </div>
    </div>
  )
}
