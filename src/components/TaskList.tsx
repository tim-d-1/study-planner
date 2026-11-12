import type { JSX } from 'react'
import { useTaskContext } from '../hooks/useTaskContext'
import { TaskItem } from './TaskItem'
import './TaskList.scss'

export function TaskList(): JSX.Element {
  const { tasks, filter } = useTaskContext()

  if (tasks.length === 0) {
    return (
      <div className="task-list__empty">
        <p>Завдань поки немає. Додайте перше навчальне завдання.</p>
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
        <p>За цим фільтром завдань немає.</p>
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
