import type { Task, TaskAction, TaskState } from '../types/task'

function finalizePendingTasks(state: TaskState): Task[] {
  if (!state.pendingAction) {
    return state.tasks
  }

  if (state.pendingAction.kind === 'delete') {
    const idToRemove = state.pendingAction.taskId
    return state.tasks.filter((task) => task.id !== idToRemove)
  }

  const idsToRemove = new Set(state.pendingAction.taskIds)
  return state.tasks.filter((task) => !idsToRemove.has(task.id))
}

export function taskReducer(state: TaskState, action: TaskAction): TaskState {
  switch (action.type) {
    case 'add': {
      const newTask: Task = {
        id: Date.now(),
        ...action.payload,
        completed: false
      }
      return {
        ...state,
        tasks: [newTask, ...state.tasks]
      }
    }

    case 'toggle': {
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.payload
            ? { ...task, completed: !task.completed }
            : task
        )
      }
    }

    case 'update': {
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.payload.id
            ? { ...task, ...action.payload.data }
            : task
        )
      }
    }

    case 'requestDelete': {
      const baseTasks = finalizePendingTasks(state)
      const exists = baseTasks.some((task) => task.id === action.payload)
      if (!exists) {
        return {
          tasks: baseTasks,
          pendingAction: null
        }
      }
      return {
        tasks: baseTasks,
        pendingAction: { kind: 'delete', taskId: action.payload }
      }
    }

    case 'confirmDelete': {
      if (state.pendingAction?.kind !== 'delete') {
        return state
      }
      const targetId = state.pendingAction.taskId
      return {
        tasks: state.tasks.filter((task) => task.id !== targetId),
        pendingAction: null
      }
    }

    case 'undoDelete': {
      if (state.pendingAction?.kind !== 'delete') {
        return state
      }
      return {
        ...state,
        pendingAction: null
      }
    }

    case 'requestClearCompleted': {
      const baseTasks = finalizePendingTasks(state)
      const completedIds = baseTasks
        .filter((task) => task.completed)
        .map((task) => task.id)
      if (completedIds.length === 0) {
        return {
          tasks: baseTasks,
          pendingAction: null
        }
      }
      return {
        tasks: baseTasks,
        pendingAction: { kind: 'clearCompleted', taskIds: completedIds }
      }
    }

    case 'confirmClearCompleted': {
      if (state.pendingAction?.kind !== 'clearCompleted') {
        return state
      }
      const idsToRemove = new Set(state.pendingAction.taskIds)
      return {
        tasks: state.tasks.filter((task) => !idsToRemove.has(task.id)),
        pendingAction: null
      }
    }

    case 'undoClearCompleted': {
      if (state.pendingAction?.kind !== 'clearCompleted') {
        return state
      }
      return {
        ...state,
        pendingAction: null
      }
    }

    case 'reset': {
      return {
        tasks: action.payload,
        pendingAction: null
      }
    }

    case 'syncFromStorage': {
      return {
        tasks: action.payload,
        pendingAction: null
      }
    }

    default:
      return state
  }
}
