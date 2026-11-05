import type { JSX } from 'react'

interface TaskStatsProps {
  total: number
  completed: number
  active: number
}

export function TaskStats({ total, completed, active }: TaskStatsProps): JSX.Element {
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0

  return (
    <section className="task-stats">
      <div className="task-stats__grid">
        <div className="task-stats__card task-stats__card--total">
          <span className="task-stats__value">{total}</span>
          <span className="task-stats__label">Загалом завдань</span>
        </div>
        <div className="task-stats__card task-stats__card--completed">
          <span className="task-stats__value">{completed}</span>
          <span className="task-stats__label">Виконано</span>
        </div>
        <div className="task-stats__card task-stats__card--active">
          <span className="task-stats__value">{active}</span>
          <span className="task-stats__label">В процесі</span>
        </div>
      </div>

      <div className="task-stats__progress-wrapper">
        <div className="task-stats__progress-meta">
          <span>Прогрес виконання</span>
          <span>{percentage}%</span>
        </div>
        <div className="task-stats__progress-track">
          <div
            className="task-stats__progress-fill"
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>
    </section>
  )
}
