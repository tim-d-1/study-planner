import type { JSX } from 'react'

interface TaskStatsProps {
  total: number
  completed: number
  active: number
}

export function TaskStats({ total, completed, active }: TaskStatsProps): JSX.Element {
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
