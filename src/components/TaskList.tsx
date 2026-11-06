import type { JSX } from 'react'
import type { Task } from '../types/task'
import { TaskItem } from './TaskItem'

interface TaskListProps {
  tasks: Task[]
  totalTasksCount: number
  onToggle: (id: number) => void
  onDelete: (id: number) => void
}

export function TaskList({
  tasks,
  totalTasksCount,
  onToggle,
  onDelete
}: TaskListProps): JSX.Element {
  if (totalTasksCount === 0) {
    return (
      <div className="task-list__empty">
        <p>Завдань поки немає. Додайте перше навчальне завдання.</p>
      </div>
    )
  }

  if (tasks.length === 0) {
    return (
      <div className="task-list__empty">
        <p>За цим фільтром завдань немає.</p>
      </div>
    )
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </ul>
  )
}
