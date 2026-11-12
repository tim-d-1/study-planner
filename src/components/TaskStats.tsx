import type { JSX } from 'react'
import { useTaskContext } from '../hooks/useTaskContext'
import './TaskStats.scss'

export function TaskStats(): JSX.Element {
  const { tasks } = useTaskContext()

  const total = tasks.length
  const completed = tasks.filter((t) => t.completed).length
  const active = total - completed

  return (
    <section className="task-stats">
      <div className="task-stats__item">
        <span className="task-stats__label">Загалом:</span>
        <span className="task-stats__value">{total}</span>
      </div>
      <div className="task-stats__item">
        <span className="task-stats__label">Виконано:</span>
        <span className="task-stats__value">{completed}</span>
      </div>
      <div className="task-stats__item">
        <span className="task-stats__label">Не виконано:</span>
        <span className="task-stats__value">{active}</span>
      </div>
    </section>
  )
}
