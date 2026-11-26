import { useEffect, useState, type JSX } from 'react'
import { useParams, Link, useNavigate, useLocation } from 'react-router'
import type { Priority, Task, TaskFormData } from '../types/task'
import { taskRepository } from '../repositories/taskRepository'
import { isAbortError } from '../api/httpClient'
import { useAuth } from '../hooks/useAuth'
import { useTaskContext } from '../hooks/useTaskContext'
import { TaskFormDialog } from '../components/TaskFormDialog'
import { ConfirmDeleteModal } from '../components/ConfirmDeleteModal'
import './TaskDetailsPage.scss'

const PRIORITY_LABELS: Record<Priority, string> = {
  low: 'Низький',
  medium: 'Середній',
  high: 'Високий'
}

export function TaskDetailsPage(): JSX.Element {
  const { taskId } = useParams<{ taskId: string }>()
  const navigate = useNavigate()
  const location = useLocation()
  const { isAuthenticated } = useAuth()
  const { showToast, setDeletingTask } = useTaskContext()

  const [task, setTask] = useState<Task | null>(null)
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)
  const [retryTrigger, setRetryTrigger] = useState<number>(0)
  const [isDialogOpen, setIsDialogOpen] = useState<boolean>(false)

  const numericId = Number(taskId)

  useEffect(() => {
    if (!taskId || Number.isNaN(numericId)) {
      setError('Некоректний ідентифікатор завдання')
      setLoading(false)
      return
    }

    const controller = new AbortController()
    setLoading(true)
    setError(null)

    taskRepository
      .getById(numericId, { signal: controller.signal })
      .then((data) => {
        setTask(data)
        setLoading(false)
      })
      .catch((err: unknown) => {
        if (isAbortError(err)) {
          return
        }
        setError('Не вдалося завантажити деталі завдання з REST API')
        setLoading(false)
      })

    return () => {
      controller.abort()
    }
  }, [taskId, numericId, retryTrigger])

  const requireAuth = (callback: () => void) => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: location } })
      return
    }
    callback()
  }

  const handleEditClick = () => {
    requireAuth(() => {
      setIsDialogOpen(true)
    })
  }

  const handleDeleteClick = () => {
    requireAuth(() => {
      if (task) {
        setDeletingTask(task)
      }
    })
  }

  const handleToggleClick = async () => {
    if (!task) return
    requireAuth(async () => {
      const nextCompleted = !task.completed
      setTask({ ...task, completed: nextCompleted })
      try {
        await taskRepository.update(task.id, { completed: nextCompleted })
        showToast(
          nextCompleted ? 'Завдання позначено як виконане' : 'Завдання позначено як активне',
          'success'
        )
      } catch {
        setTask({ ...task, completed: !nextCompleted })
        showToast('Помилка оновлення статусу завдання', 'error')
      }
    })
  }

  const handleDialogSubmit = async (data: TaskFormData): Promise<void> => {
    if (!task) return
    try {
      const updated = await taskRepository.update(task.id, data)
      setTask(updated)
      setIsDialogOpen(false)
      showToast('Завдання успішно оновлено', 'success')
    } catch {
      showToast('Помилка збереження оновлень', 'error')
    }
  }

  if (loading) {
    return (
      <div className="task-details-page">
        <Link to="/tasks" className="task-details-page__back-link">
          ← Назад до списку завдань
        </Link>
        <div className="task-details-page__loading">
          <p>Завантаження деталей завдання...</p>
        </div>
      </div>
    )
  }

  if (error || !task) {
    return (
      <div className="task-details-page">
        <Link to="/tasks" className="task-details-page__back-link">
          ← Назад до списку завдань
        </Link>
        <div className="task-details-page__error">
          <p>{error || 'Завдання не знайдено'}</p>
          <button
            type="button"
            className="task-details-page__retry-btn"
            onClick={() => setRetryTrigger((prev) => prev + 1)}
          >
            Спробувати ще
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="task-details-page">
      <Link to="/tasks" className="task-details-page__back-link">
        ← Назад до списку завдань
      </Link>

      <div className="task-details-page__card">
        <div className="task-details-page__header">
          <div className="task-details-page__title-wrap">
            <h2
              className={`task-details-page__title ${
                task.completed ? 'task-details-page__title--completed' : ''
              }`}
            >
              {task.title}
            </h2>
            <span
              className={`task-details-page__status-badge ${
                task.completed
                  ? 'task-details-page__status-badge--completed'
                  : 'task-details-page__status-badge--active'
              }`}
            >
              {task.completed ? 'Виконано' : 'В процесі'}
            </span>
          </div>

          <div className="task-details-page__actions">
            <button
              type="button"
              className="task-details-page__btn"
              onClick={handleToggleClick}
            >
              {task.completed ? 'Позначити як активне' : 'Позначити як виконане'}
            </button>
            <button
              type="button"
              className="task-details-page__btn task-details-page__btn--primary"
              onClick={handleEditClick}
            >
              Редагувати
            </button>
            <button
              type="button"
              className="task-details-page__btn task-details-page__btn--danger"
              onClick={handleDeleteClick}
            >
              Видалити
            </button>
          </div>
        </div>

        <div className="task-details-page__meta-grid">
          <div className="task-details-page__meta-item">
            <span className="task-details-page__meta-label">ID завдання</span>
            <span className="task-details-page__meta-value">№{task.id}</span>
          </div>

          <div className="task-details-page__meta-item">
            <span className="task-details-page__meta-label">Категорія</span>
            <span className="task-details-page__meta-value">{task.category}</span>
          </div>

          <div className="task-details-page__meta-item">
            <span className="task-details-page__meta-label">Пріоритет</span>
            <span className="task-details-page__meta-value">
              {PRIORITY_LABELS[task.priority]}
            </span>
          </div>

          <div className="task-details-page__meta-item">
            <span className="task-details-page__meta-label">Автор (Клієнтські дані)</span>
            <span className="task-details-page__meta-value">{task.createdBy}</span>
          </div>

          <div className="task-details-page__meta-item">
            <span className="task-details-page__meta-label">Дата створення</span>
            <span className="task-details-page__meta-value">{task.createdAt}</span>
          </div>
        </div>

        <div className="task-details-page__description-block">
          <span className="task-details-page__description-label">Опис завдання</span>
          <p className="task-details-page__description-text">
            {task.description || 'Опис відсутній для цього завдання.'}
          </p>
        </div>
      </div>

      <TaskFormDialog
        open={isDialogOpen}
        mode="edit"
        task={task}
        onClose={() => setIsDialogOpen(false)}
        onSubmit={handleDialogSubmit}
      />

      <ConfirmDeleteModal />
    </div>
  )
}
