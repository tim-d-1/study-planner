import {
  useState,
  useEffect,
  useCallback,
  useMemo,
  type ReactNode,
  type JSX
} from 'react'
import type { Task, TaskFilter, TaskFormData, ToastMessage, ToastType } from '../types/task'
import { taskRepository } from '../repositories/taskRepository'
import { isAbortError } from '../api/httpClient'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { useDebounce } from '../hooks/useDebounce'
import { TaskContext, type TaskContextValue } from './taskContextDef'

const FILTER_STORAGE_KEY = 'study_planner_filter'
const PAGE_SIZE = 10
const TOAST_DURATION_MS = 3000

interface TaskProviderProps {
  children: ReactNode
}

export function TaskProvider({ children }: TaskProviderProps): JSX.Element {
  const [tasks, setTasks] = useState<Task[]>([])
  const [total, setTotal] = useState<number>(0)
  const [page, setPage] = useState<number>(1)
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)
  const [fetchTrigger, setFetchTrigger] = useState<number>(0)

  const [searchQuery, setSearchQuery] = useState<string>('')
  const debouncedSearchQuery = useDebounce(searchQuery, 400)
  const [filter, setFilter] = useLocalStorage<TaskFilter>(FILTER_STORAGE_KEY, 'all')

  const [editingTask, setEditingTask] = useState<Task | null>(null)
  const [selectedTaskId, setSelectedTaskId] = useState<number | null>(null)
  const [deletingTask, setDeletingTask] = useState<Task | null>(null)
  const [toast, setToast] = useState<ToastMessage | null>(null)

  const limit = PAGE_SIZE
  const totalPages = Math.max(1, Math.ceil(total / limit))

  const showToast = useCallback((text: string, type: ToastType = 'info', duration: number = TOAST_DURATION_MS) => {
    setToast({
      id: Date.now(),
      text,
      type,
      duration
    })
  }, [])

  const dismissToast = useCallback(() => {
    setToast(null)
  }, [])

  useEffect(() => {
    if (!toast) {
      return
    }

    const timer = setTimeout(() => {
      setToast(null)
    }, toast.duration || TOAST_DURATION_MS)

    return () => {
      clearTimeout(timer)
    }
  }, [toast])

  const refetch = useCallback(() => {
    setFetchTrigger((prev) => prev + 1)
  }, [])

  const handleSetSearchQuery = useCallback((query: string) => {
    setSearchQuery(query)
    setPage(1)
  }, [])

  const handleSetPage = useCallback((newPage: number) => {
    setPage(newPage)
  }, [])

  useEffect(() => {
    const controller = new AbortController()
    setIsLoading(true)
    setError(null)

    const skip = (page - 1) * limit

    taskRepository
      .getAll({
        limit,
        skip,
        q: debouncedSearchQuery,
        signal: controller.signal
      })
      .then((result) => {
        setTasks(result.tasks)
        setTotal(result.total)
        setIsLoading(false)
      })
      .catch((err: unknown) => {
        if (isAbortError(err)) {
          return
        }
        setError('Помилка завантаження. Перевірте з’єднання із сервером.')
        setIsLoading(false)
      })

    return () => {
      controller.abort()
    }
  }, [page, limit, debouncedSearchQuery, fetchTrigger])

  useEffect(() => {
    const activeCount = tasks.filter((t) => !t.completed).length
    document.title = `Study Planner — ${activeCount} active`
  }, [tasks])

  const createTask = useCallback(
    async (data: TaskFormData): Promise<boolean> => {
      try {
        const created = await taskRepository.create(data)
        setTasks((prev) => [created, ...prev])
        setTotal((prev) => prev + 1)
        showToast('Завдання успішно створено', 'success')
        return true
      } catch {
        showToast('Не вдалося створити завдання', 'error')
        return false
      }
    },
    [showToast]
  )

  const updateTask = useCallback(
    async (id: number, data: TaskFormData): Promise<boolean> => {
      try {
        const updated = await taskRepository.update(id, data)
        setTasks((prev) => prev.map((t) => (t.id === id ? updated : t)))
        setEditingTask(null)
        showToast('Завдання успішно оновлено', 'success')
        return true
      } catch {
        showToast('Не вдалося оновити завдання', 'error')
        return false
      }
    },
    [showToast]
  )

  const toggleTask = useCallback(
    async (id: number): Promise<void> => {
      const target = tasks.find((t) => t.id === id)
      if (!target) {
        return
      }

      const originalCompleted = target.completed
      const nextCompleted = !originalCompleted

      setTasks((prev) =>
        prev.map((t) => (t.id === id ? { ...t, completed: nextCompleted } : t))
      )

      try {
        await taskRepository.update(id, { completed: nextCompleted })
        showToast(
          nextCompleted ? 'Завдання позначено як виконане' : 'Завдання позначено як активне',
          'success'
        )
      } catch {
        setTasks((prev) =>
          prev.map((t) => (t.id === id ? { ...t, completed: originalCompleted } : t))
        )
        showToast('Помилка оновлення статусу завдання', 'error')
      }
    },
    [tasks, showToast]
  )

  const confirmDelete = useCallback(
    async (id: number): Promise<void> => {
      try {
        await taskRepository.delete(id)
        setTasks((prev) => prev.filter((t) => t.id !== id))
        setTotal((prev) => Math.max(0, prev - 1))
        setDeletingTask(null)
        showToast('Завдання успішно видалено', 'info')
      } catch {
        showToast('Не вдалося видалити завдання', 'error')
      }
    },
    [showToast]
  )

  const startEdit = useCallback((task: Task) => {
    setEditingTask(task)
  }, [])

  const cancelEdit = useCallback(() => {
    setEditingTask(null)
  }, [])

  const contextValue = useMemo<TaskContextValue>(
    () => ({
      tasks,
      total,
      page,
      limit,
      totalPages,
      setPage: handleSetPage,
      isLoading,
      error,
      refetch,
      searchQuery,
      setSearchQuery: handleSetSearchQuery,
      filter,
      setFilter,
      editingTask,
      startEdit,
      cancelEdit,
      selectedTaskId,
      setSelectedTaskId,
      deletingTask,
      setDeletingTask,
      toast,
      showToast,
      dismissToast,
      createTask,
      updateTask,
      toggleTask,
      confirmDelete
    }),
    [
      tasks,
      total,
      page,
      limit,
      totalPages,
      handleSetPage,
      isLoading,
      error,
      refetch,
      searchQuery,
      handleSetSearchQuery,
      filter,
      setFilter,
      editingTask,
      startEdit,
      cancelEdit,
      selectedTaskId,
      setSelectedTaskId,
      deletingTask,
      setDeletingTask,
      toast,
      showToast,
      dismissToast,
      createTask,
      updateTask,
      toggleTask,
      confirmDelete
    ]
  )

  return <TaskContext.Provider value={contextValue}>{children}</TaskContext.Provider>
}
