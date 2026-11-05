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
        <div className="task-list__empty-icon">
          <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <polyline points="14 2 14 8 20 8" />
            <line x1="12" y1="18" x2="12" y2="12" />
            <line x1="9" y1="15" x2="15" y2="15" />
          </svg>
        </div>
        <h3 className="task-list__empty-title">Завдань поки немає</h3>
        <p className="task-list__empty-text">
          Додайте перше навчальне завдання, скориставшись формою вище.
        </p>
      </div>
    )
  }

  if (tasks.length === 0) {
    return (
      <div className="task-list__empty">
        <div className="task-list__empty-icon">
          <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
            <line x1="8" y1="11" x2="14" y2="11" />
          </svg>
        </div>
        <h3 className="task-list__empty-title">За цим фільтром завдань немає</h3>
        <p className="task-list__empty-text">
          Спробуйте обрати інший фільтр або очистити пошуковий запит.
        </p>
      </div>
    )
  }

  return (
    <div className="task-list">
      <ul className="task-list__items">
        {tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            onToggle={onToggle}
            onDelete={onDelete}
          />
        ))}
      </ul>
    </div>
  )
}
