import type { JSX } from 'react'
import { useTaskContext } from '../hooks/useTaskContext'
import { TaskItem } from './TaskItem'
import './TaskList.scss'

export function TaskList(): JSX.Element {
  const { tasks, filter, isLoading, error, refetch } = useTaskContext()

  if (isLoading) {
    return (
      <div className="task-list__loading">
        <div className="task-list__spinner" />
        <p>Завантаження завдань через REST API...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="task-list__error">
        <p className="task-list__error-message">{error}</p>
        <button type="button" className="task-list__retry-btn" onClick={refetch}>
          Спробувати ще
        </button>
      </div>
    )
  }

  const visibleTasks = tasks.filter((task) => {
    if (filter === 'completed') return task.completed
    if (filter === 'active') return !task.completed
    return true
  })

  if (visibleTasks.length === 0) {
    return (
      <div className="task-list__empty">
        <p>Завдань не знайдено.</p>
      </div>
    )
  }

  return (
    <ul className="task-list">
      {visibleTasks.map((task) => (
        <TaskItem key={task.id} task={task} />
      ))}
    </ul>
  )
}
