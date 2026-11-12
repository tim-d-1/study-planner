import type { JSX } from 'react'
import { useTaskContext } from '../hooks/useTaskContext'
import './Toast.scss'

export function Toast(): JSX.Element | null {
  const { toast, undoDelete, dismissToast } = useTaskContext()

  if (!toast) {
    return null
  }

  return (
    <div
      key={toast.id}
      className={`toast toast--${toast.type}`}
      role="status"
      aria-live="polite"
    >
      <div className="toast__body">
        <span className="toast__text">{toast.text}</span>
        <div className="toast__actions">
          {toast.undoable && (
            <button
              type="button"
              className="toast__undo-btn"
              onClick={undoDelete}
            >
              Скасувати (Undo)
            </button>
          )}
          <button
            type="button"
            className="toast__close-btn"
            onClick={dismissToast}
            aria-label="Закрити"
          >
            &times;
          </button>
        </div>
      </div>

      {toast.undoable && (
        <div className="toast__progress-track">
          <div className="toast__progress-fill" />
        </div>
      )}
    </div>
  )
}
