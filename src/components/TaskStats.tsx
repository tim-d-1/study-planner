import type { JSX } from 'react'
import { useTaskContext } from '../hooks/useTaskContext'
import './TaskStats.scss'

export function TaskStats(): JSX.Element {
  const { tasks, total } = useTaskContext()

  const completedOnPage = tasks.filter((t) => t.completed).length
  const activeOnPage = tasks.length - completedOnPage

  return (
    <section className="task-stats">
      <div className="task-stats__item">
        <span className="task-stats__label">Всього в системі:</span>
        <span className="task-stats__value">{total}</span>
      </div>
      <div className="task-stats__item">
        <span className="task-stats__label">На сторінці:</span>
        <span className="task-stats__value">{tasks.length}</span>
      </div>
      <div className="task-stats__item">
        <span className="task-stats__label">Виконано:</span>
        <span className="task-stats__value">{completedOnPage}</span>
      </div>
      <div className="task-stats__item">
        <span className="task-stats__label">Активні:</span>
        <span className="task-stats__value">{activeOnPage}</span>
      </div>
    </section>
  )
}
