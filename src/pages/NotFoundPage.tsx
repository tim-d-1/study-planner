import type { JSX } from 'react'
import { Link } from 'react-router'
import './NotFoundPage.scss'

export function NotFoundPage(): JSX.Element {
  return (
    <div className="not-found-page">
      <h2 className="not-found-page__code">404</h2>
      <h3 className="not-found-page__title">Сторінку не знайдено</h3>
      <p className="not-found-page__text">
        Запитувана сторінка не існує або була переміщена. Перевірте правильність введеної адреси.
      </p>
      <Link to="/tasks" className="not-found-page__link">
        Повернутися до списку завдань
      </Link>
    </div>
  )
}
