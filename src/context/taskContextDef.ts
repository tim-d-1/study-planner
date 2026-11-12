import { createContext } from 'react'
import type {
  PendingAction,
  Task,
  TaskFilter,
  TaskFormData,
  ToastMessage,
  ToastType
} from '../types/task'

export interface TaskContextValue {
  tasks: Task[]
  filter: TaskFilter
  setFilter: (filter: TaskFilter) => void
  editingTask: Task | null
  pendingAction: PendingAction | null
  toast: ToastMessage | null
  addTask: (data: TaskFormData) => void
  updateTask: (id: number, data: TaskFormData) => void
  toggleTask: (id: number) => void
  requestDelete: (id: number) => void
  undoDelete: () => void
  requestClearCompleted: () => void
  resetTasks: () => void
  startEdit: (task: Task) => void
  cancelEdit: () => void
  showToast: (text: string, type?: ToastType) => void
  dismissToast: () => void
}

export const TaskContext = createContext<TaskContextValue | null>(null)
