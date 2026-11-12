import type { JSX } from 'react'
import './Header.scss'

export function Header(): JSX.Element {
  return (
    <header className="study-header">
      <h1 className="study-header__title">Study Planner</h1>
      <p className="study-header__subtitle">
        Планувальник навчальних завдань
      </p>
    </header>
  )
}
