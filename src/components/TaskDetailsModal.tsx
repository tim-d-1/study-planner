import { useEffect, useState, type JSX } from 'react'
import type { Task } from '../types/task'
import { taskRepository } from '../repositories/taskRepository'
import { isAbortError } from '../api/httpClient'
import { useTaskContext } from '../hooks/useTaskContext'
import './TaskDetailsModal.scss'

const PRIORITY_LABELS: Record<Task['priority'], string> = {
  low: 'Низький',
  medium: 'Середній',
  high: 'Високий'
}

export function TaskDetailsModal(): JSX.Element | null {
  const { selectedTaskId, setSelectedTaskId } = useTaskContext()
  const [task, setTask] = useState<Task | null>(null)
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)
  const [retryTrigger, setRetryTrigger] = useState<number>(0)

  useEffect(() => {
    if (selectedTaskId === null) {
      setTask(null)
      return
    }

    const controller = new AbortController()
    setLoading(true)
    setError(null)

    taskRepository
      .getById(selectedTaskId, { signal: controller.signal })
      .then((data) => {
        setTask(data)
        setLoading(false)
      })
      .catch((err: unknown) => {
        if (isAbortError(err)) {
          return
        }
        setError('Не вдалося отримати дані завдання з API.')
        setLoading(false)
      })

    return () => {
      controller.abort()
    }
  }, [selectedTaskId, retryTrigger])

  if (selectedTaskId === null) {
    return null
  }

  const handleClose = () => {
    setSelectedTaskId(null)
  }

  const handleRetry = () => {
    setRetryTrigger((prev) => prev + 1)
  }

  return (
    <div className="modal-backdrop" onClick={handleClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-content__header">
          <h2 className="modal-content__title">Деталі завдання №{selectedTaskId}</h2>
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
          {loading && (
            <div className="modal-content__loading">
              <p>Завантаження деталей з сервера...</p>
            </div>
          )}

          {error && (
            <div className="modal-content__error">
              <p>{error}</p>
              <button
                type="button"
                className="modal-content__btn modal-content__btn--primary"
                onClick={handleRetry}
              >
                Спробувати ще
              </button>
            </div>
          )}

          {!loading && !error && task && (
            <>
              <div className="modal-content__field">
                <span className="modal-content__field-label">Назва:</span>
                <span className="modal-content__field-value">{task.title}</span>
              </div>

              <div className="modal-content__field">
                <span className="modal-content__field-label">Опис:</span>
                <span className="modal-content__field-value">
                  {task.description || 'Опис відсутній'}
                </span>
              </div>

              <div className="modal-content__field">
                <span className="modal-content__field-label">Категорія:</span>
                <span className="modal-content__field-value">{task.category}</span>
              </div>

              <div className="modal-content__field">
                <span className="modal-content__field-label">Пріоритет:</span>
                <span className="modal-content__field-value">
                  {PRIORITY_LABELS[task.priority]}
                </span>
              </div>

              <div className="modal-content__field">
                <span className="modal-content__field-label">Статус:</span>
                <span className="modal-content__field-value">
                  {task.completed ? 'Виконано' : 'Активне (Не виконано)'}
                </span>
              </div>

              {task.userId !== undefined && (
                <div className="modal-content__field">
                  <span className="modal-content__field-label">User ID (API):</span>
                  <span className="modal-content__field-value">{task.userId}</span>
                </div>
              )}
            </>
          )}
        </div>

        <div className="modal-content__footer">
          <button
            type="button"
            className="modal-content__btn"
            onClick={handleClose}
          >
            Закрити
          </button>
        </div>
      </div>
    </div>
  )
}
