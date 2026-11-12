import {
  useReducer,
  useState,
  useEffect,
  useCallback,
  useMemo,
  type ReactNode,
  type JSX
} from 'react'
import type {
  Task,
  TaskFilter,
  TaskFormData,
  TaskState,
  ToastMessage,
  ToastType
} from '../types/task'
import { initialTasks } from '../data/initialTasks'
import { taskReducer } from '../reducers/taskReducer'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { TaskContext, type TaskContextValue } from './taskContextDef'

const TASKS_STORAGE_KEY = 'study_planner_tasks'
const FILTER_STORAGE_KEY = 'study_planner_filter'
const UNDO_TIMEOUT_MS = 5000
const TOAST_DURATION_MS = 3000

function loadInitialTaskState(fallback: Task[]): TaskState {
  try {
    const raw = localStorage.getItem(TASKS_STORAGE_KEY)
    if (raw) {
      const parsed: unknown = JSON.parse(raw)
      if (Array.isArray(parsed)) {
        return {
          tasks: parsed as Task[],
          pendingAction: null
        }
      }
    }
  } catch {
    return {
      tasks: fallback,
      pendingAction: null
    }
  }
  return {
    tasks: fallback,
    pendingAction: null
  }
}

interface TaskProviderProps {
  children: ReactNode
}

export function TaskProvider({ children }: TaskProviderProps): JSX.Element {
  const [state, dispatch] = useReducer(taskReducer, initialTasks, loadInitialTaskState)
  const [filter, setFilter] = useLocalStorage<TaskFilter>(FILTER_STORAGE_KEY, 'all')
  const [editingTask, setEditingTask] = useState<Task | null>(null)
  const [toast, setToast] = useState<ToastMessage | null>(null)

  useEffect(() => {
    try {
      localStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(state.tasks))
    } catch {
      return
    }
  }, [state.tasks])

  useEffect(() => {
    const activeCount = state.tasks.filter((task) => !task.completed).length
    document.title = `Study Planner — ${activeCount} active tasks`
  }, [state.tasks])

  useEffect(() => {
    if (!state.pendingAction) {
      return
    }

    const kind = state.pendingAction.kind
    const timerId = setTimeout(() => {
      if (kind === 'delete') {
        dispatch({ type: 'confirmDelete' })
        setToast({
          id: Date.now(),
          text: 'Завдання остаточно видалено',
          type: 'info',
          duration: TOAST_DURATION_MS
        })
      } else {
        dispatch({ type: 'confirmClearCompleted' })
        setToast({
          id: Date.now(),
          text: 'Виконані завдання остаточно видалено',
          type: 'info',
          duration: TOAST_DURATION_MS
        })
      }
    }, UNDO_TIMEOUT_MS)

    return () => clearTimeout(timerId)
  }, [state.pendingAction])

  useEffect(() => {
    if (!toast || toast.undoable) {
      return
    }

    const timerId = setTimeout(() => {
      setToast(null)
    }, toast.duration ?? TOAST_DURATION_MS)

    return () => clearTimeout(timerId)
  }, [toast])

  useEffect(() => {
    const handleStorage = (event: StorageEvent) => {
      if (event.key === TASKS_STORAGE_KEY && event.newValue) {
        try {
          const parsed: unknown = JSON.parse(event.newValue)
          if (Array.isArray(parsed)) {
            dispatch({ type: 'syncFromStorage', payload: parsed as Task[] })
          }
        } catch {
          return
        }
      }
    }

    window.addEventListener('storage', handleStorage)
    return () => window.removeEventListener('storage', handleStorage)
  }, [])

  const showToast = useCallback((text: string, type: ToastType = 'info') => {
    setToast({
      id: Date.now(),
      text,
      type,
      duration: TOAST_DURATION_MS
    })
  }, [])

  const dismissToast = useCallback(() => {
    setToast(null)
  }, [])

  const addTask = useCallback(
    (data: TaskFormData) => {
      dispatch({ type: 'add', payload: data })
      showToast('Завдання створено', 'success')
    },
    [showToast]
  )

  const updateTask = useCallback(
    (id: number, data: TaskFormData) => {
      dispatch({ type: 'update', payload: { id, data } })
      setEditingTask(null)
      showToast('Завдання оновлено', 'success')
    },
    [showToast]
  )

  const toggleTask = useCallback((id: number) => {
    dispatch({ type: 'toggle', payload: id })
  }, [])

  const requestDelete = useCallback((id: number) => {
    setEditingTask((current) => (current?.id === id ? null : current))
    dispatch({ type: 'requestDelete', payload: id })
    setToast({
      id: Date.now(),
      text: 'Завдання буде видалено',
      type: 'warning',
      duration: UNDO_TIMEOUT_MS,
      undoable: true
    })
  }, [])

  const undoDelete = useCallback(() => {
    if (state.pendingAction?.kind === 'delete') {
      dispatch({ type: 'undoDelete' })
      showToast('Видалення скасовано', 'info')
    } else if (state.pendingAction?.kind === 'clearCompleted') {
      dispatch({ type: 'undoClearCompleted' })
      showToast('Очищення скасовано', 'info')
    }
  }, [state.pendingAction, showToast])

  const requestClearCompleted = useCallback(() => {
    const hasCompleted = state.tasks.some((task) => task.completed)
    if (!hasCompleted) {
      showToast('Немає виконаних завдань для очищення', 'error')
      return
    }
    dispatch({ type: 'requestClearCompleted' })
    setToast({
      id: Date.now(),
      text: 'Виконані завдання буде видалено',
      type: 'warning',
      duration: UNDO_TIMEOUT_MS,
      undoable: true
    })
  }, [state.tasks, showToast])

  const resetTasks = useCallback(() => {
    setEditingTask(null)
    dispatch({ type: 'reset', payload: initialTasks })
    showToast('Дані скинуто до початкових', 'info')
  }, [showToast])

  const startEdit = useCallback((task: Task) => {
    setEditingTask(task)
  }, [])

  const cancelEdit = useCallback(() => {
    setEditingTask(null)
  }, [])

  const value = useMemo<TaskContextValue>(
    () => ({
      tasks: state.tasks,
      filter,
      setFilter,
      editingTask,
      pendingAction: state.pendingAction,
      toast,
      addTask,
      updateTask,
      toggleTask,
      requestDelete,
      undoDelete,
      requestClearCompleted,
      resetTasks,
      startEdit,
      cancelEdit,
      showToast,
      dismissToast
    }),
    [
      state.tasks,
      state.pendingAction,
      filter,
      setFilter,
      editingTask,
      toast,
      addTask,
      updateTask,
      toggleTask,
      requestDelete,
      undoDelete,
      requestClearCompleted,
      resetTasks,
      startEdit,
      cancelEdit,
      showToast,
      dismissToast
    ]
  )

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>
}
