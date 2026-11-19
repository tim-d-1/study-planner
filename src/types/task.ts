export type Priority = 'low' | 'medium' | 'high'

export type TaskFilter = 'all' | 'completed' | 'active'

export interface Task {
  id: number
  title: string
  description: string
  completed: boolean
  priority: Priority
  category: string
  userId?: number
}

export interface TaskFormData {
  title: string
  description: string
  category: string
  priority: Priority
}

export type ToastType = 'success' | 'info' | 'warning' | 'error'

export interface ToastMessage {
  id: number
  text: string
  type: ToastType
  duration?: number
}
