import { createContext } from 'react'
import type { Task, TaskFilter, TaskFormData, ToastMessage, ToastType } from '../types/task'

export interface TaskContextValue {
  tasks: Task[]
  total: number
  page: number
  limit: number
  totalPages: number
  setPage: (page: number) => void
  isLoading: boolean
  error: string | null
  refetch: () => void
  searchQuery: string
  setSearchQuery: (query: string) => void
  filter: TaskFilter
  setFilter: (filter: TaskFilter) => void
  editingTask: Task | null
  startEdit: (task: Task) => void
  cancelEdit: () => void
  selectedTaskId: number | null
  setSelectedTaskId: (id: number | null) => void
  deletingTask: Task | null
  setDeletingTask: (task: Task | null) => void
  toast: ToastMessage | null
  showToast: (text: string, type?: ToastType) => void
  dismissToast: () => void
  createTask: (data: TaskFormData) => Promise<boolean>
  updateTask: (id: number, data: TaskFormData) => Promise<boolean>
  toggleTask: (id: number) => Promise<void>
  confirmDelete: (id: number) => Promise<void>
}

export const TaskContext = createContext<TaskContextValue | null>(null)
