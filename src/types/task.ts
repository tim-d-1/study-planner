export type Priority = 'low' | 'medium' | 'high'

export type TaskFilter = 'all' | 'completed' | 'active'

export interface Task {
  id: number
  title: string
  description: string
  completed: boolean
  priority: Priority
  category: string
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
  undoable?: boolean
}

export type PendingAction =
  | { kind: 'delete'; taskId: number }
  | { kind: 'clearCompleted'; taskIds: number[] }

export interface TaskState {
  tasks: Task[]
  pendingAction: PendingAction | null
}

export type TaskAction =
  | { type: 'add'; payload: TaskFormData }
  | { type: 'toggle'; payload: number }
  | { type: 'update'; payload: { id: number; data: TaskFormData } }
  | { type: 'requestDelete'; payload: number }
  | { type: 'confirmDelete' }
  | { type: 'undoDelete' }
  | { type: 'requestClearCompleted' }
  | { type: 'confirmClearCompleted' }
  | { type: 'undoClearCompleted' }
  | { type: 'reset'; payload: Task[] }
  | { type: 'syncFromStorage'; payload: Task[] }
