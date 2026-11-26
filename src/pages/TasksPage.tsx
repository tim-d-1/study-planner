import { useState, useEffect, useMemo, type JSX, type ChangeEvent } from 'react'
import { useLocation, useNavigate, useSearchParams } from 'react-router'
import type { Priority, Task, TaskFilter, TaskFormData } from '../types/task'
import { taskRepository } from '../repositories/taskRepository'
import { isAbortError } from '../api/httpClient'
import { useAuth } from '../hooks/useAuth'
import { useTaskContext } from '../hooks/useTaskContext'
import { useDebounce } from '../hooks/useDebounce'
import { TaskItem } from '../components/TaskItem'
import { TaskFormDialog } from '../components/TaskFormDialog'
import { ConfirmDeleteModal } from '../components/ConfirmDeleteModal'
import './TasksPage.scss'
import '../components/TaskList.scss'
import '../components/Pagination.scss'

const PAGE_SIZE = 10

export function TasksPage(): JSX.Element {
  const [searchParams, setSearchParams] = useSearchParams()
  const { user, isAuthenticated } = useAuth()
  const { showToast } = useTaskContext()
  const navigate = useNavigate()
  const location = useLocation()

  const statusParam = (searchParams.get('status') as TaskFilter) || 'all'
  const priorityParam = (searchParams.get('priority') as Priority | 'all') || 'all'
  const queryParam = searchParams.get('q') || ''
  const pageParam = Math.max(1, parseInt(searchParams.get('page') || '1', 10))

  const [searchInput, setSearchInput] = useState<string>(queryParam)
  const debouncedSearch = useDebounce(searchInput, 400)

  const [tasks, setTasks] = useState<Task[]>([])
  const [total, setTotal] = useState<number>(0)
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)
  const [retryTrigger, setRetryTrigger] = useState<number>(0)
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState<boolean>(false)

  useEffect(() => {
    setSearchInput(queryParam)
  }, [queryParam])

  useEffect(() => {
    if (debouncedSearch !== queryParam) {
      const next = new URLSearchParams(searchParams)
      if (debouncedSearch.trim()) {
        next.set('q', debouncedSearch.trim())
      } else {
        next.delete('q')
      }
      next.set('page', '1')
      setSearchParams(next)
    }
  }, [debouncedSearch, queryParam, searchParams, setSearchParams])

  useEffect(() => {
    const controller = new AbortController()
    setIsLoading(true)
    setError(null)

    const skip = (pageParam - 1) * PAGE_SIZE

    taskRepository
      .getAll({
        limit: PAGE_SIZE,
        skip,
        q: queryParam,
        signal: controller.signal
      })
      .then((res) => {
        setTasks(res.tasks)
        setTotal(res.total)
        setIsLoading(false)
      })
      .catch((err: unknown) => {
        if (isAbortError(err)) {
          return
        }
        setError('Помилка завантаження завдань із REST API')
        setIsLoading(false)
      })

    return () => {
      controller.abort()
    }
  }, [pageParam, queryParam, retryTrigger])

  const setParam = (key: string, value: string) => {
    const next = new URLSearchParams(searchParams)
    if (value && value !== 'all') {
      next.set(key, value)
    } else {
      next.delete(key)
    }
    next.set('page', '1')
    setSearchParams(next)
  }

  const setPage = (newPage: number) => {
    const next = new URLSearchParams(searchParams)
    next.set('page', String(newPage))
    setSearchParams(next)
  }

  const handleCreateClick = () => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: location } })
      return
    }
    setIsCreateDialogOpen(true)
  }

  const handleCreateSubmit = async (data: TaskFormData): Promise<void> => {
    try {
      const creator = user ? `${user.firstName} ${user.lastName} (${user.username})` : undefined
      const created = await taskRepository.create(data, creator)
      setTasks((prev) => [created, ...prev])
      setTotal((prev) => prev + 1)
      setIsCreateDialogOpen(false)
      showToast('Завдання успішно створено', 'success')
    } catch {
      showToast('Помилка при створенні завдання', 'error')
    }
  }

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      if (statusParam === 'completed' && !task.completed) {
        return false
      }
      if (statusParam === 'active' && task.completed) {
        return false
      }
      if (priorityParam !== 'all' && task.priority !== priorityParam) {
        return false
      }
      return true
    })
  }, [tasks, statusParam, priorityParam])

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE))
  const completedOnPage = filteredTasks.filter((t) => t.completed).length
  const activeOnPage = filteredTasks.length - completedOnPage

  return (
    <div className="tasks-page">
      <div className="tasks-page__top-bar">
        <div className="tasks-page__stats">
          <div className="tasks-page__stat-item">
            Всього в системі: <span className="tasks-page__stat-value">{total}</span>
          </div>
          <div className="tasks-page__stat-item">
            На сторінці: <span className="tasks-page__stat-value">{filteredTasks.length}</span>
          </div>
          <div className="tasks-page__stat-item">
            Виконано: <span className="tasks-page__stat-value">{completedOnPage}</span>
          </div>
          <div className="tasks-page__stat-item">
            Активні: <span className="tasks-page__stat-value">{activeOnPage}</span>
          </div>
        </div>

        <button
          type="button"
          className="tasks-page__create-btn"
          onClick={handleCreateClick}
        >
          + Створити завдання
        </button>
      </div>

      <div className="tasks-page__filters-card">
        <input
          type="text"
          className="tasks-page__search-input"
          placeholder="Швидкий пошук завдань через DummyJSON API..."
          value={searchInput}
          onChange={(e: ChangeEvent<HTMLInputElement>) => setSearchInput(e.target.value)}
        />

        <div className="tasks-page__filters-row">
          <div className="tasks-page__filter-group">
            <span className="tasks-page__group-label">Статус:</span>
            <button
              type="button"
              className={`tasks-page__filter-btn ${
                statusParam === 'all' ? 'tasks-page__filter-btn--active' : ''
              }`}
              onClick={() => setParam('status', 'all')}
            >
              Всі
            </button>
            <button
              type="button"
              className={`tasks-page__filter-btn ${
                statusParam === 'active' ? 'tasks-page__filter-btn--active' : ''
              }`}
              onClick={() => setParam('status', 'active')}
            >
              Не виконані
            </button>
            <button
              type="button"
              className={`tasks-page__filter-btn ${
                statusParam === 'completed' ? 'tasks-page__filter-btn--active' : ''
              }`}
              onClick={() => setParam('status', 'completed')}
            >
              Виконані
            </button>
          </div>

          <div className="tasks-page__filter-group">
            <span className="tasks-page__group-label">Пріоритет:</span>
            <select
              className="tasks-page__priority-select"
              value={priorityParam}
              onChange={(e) => setParam('priority', e.target.value)}
            >
              <option value="all">Всі пріоритети</option>
              <option value="low">Низький</option>
              <option value="medium">Середній</option>
              <option value="high">Високий</option>
            </select>
          </div>
        </div>
      </div>

      {isLoading && (
        <div className="task-list__loading">
          <div className="task-list__spinner" />
          <p>Завантаження завдань через REST API...</p>
        </div>
      )}

      {error && !isLoading && (
        <div className="task-list__error">
          <p className="task-list__error-message">{error}</p>
          <button
            type="button"
            className="task-list__retry-btn"
            onClick={() => setRetryTrigger((prev) => prev + 1)}
          >
            Спробувати ще
          </button>
        </div>
      )}

      {!isLoading && !error && filteredTasks.length === 0 && (
        <div className="task-list__empty">
          <p>Завдань за вказаними фільтрами не знайдено.</p>
        </div>
      )}

      {!isLoading && !error && filteredTasks.length > 0 && (
        <ul className="task-list">
          {filteredTasks.map((task) => (
            <TaskItem key={task.id} task={task} />
          ))}
        </ul>
      )}

      {totalPages > 1 && (
        <nav className="pagination" aria-label="Пагінація завдань">
          <div className="pagination__info">
            Сторінка {pageParam} з {totalPages} (Всього: {total})
          </div>

          <div className="pagination__controls">
            <button
              type="button"
              className="pagination__btn"
              disabled={pageParam <= 1 || isLoading}
              onClick={() => setPage(pageParam - 1)}
            >
              Попередня
            </button>

            <span className="pagination__btn pagination__btn--active">
              {pageParam}
            </span>

            <button
              type="button"
              className="pagination__btn"
              disabled={pageParam >= totalPages || isLoading}
              onClick={() => setPage(pageParam + 1)}
            >
              Наступна
            </button>
          </div>
        </nav>
      )}

      <TaskFormDialog
        open={isCreateDialogOpen}
        mode="create"
        onClose={() => setIsCreateDialogOpen(false)}
        onSubmit={handleCreateSubmit}
      />

      <ConfirmDeleteModal />
    </div>
  )
}
