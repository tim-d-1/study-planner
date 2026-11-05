import type { JSX } from 'react'

export function Header(): JSX.Element {
  return (
    <header className="study-header">
      <div className="study-header__icon-box">
        <svg
          width="26"
          height="26"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z" />
          <path d="M6 6h10" />
          <path d="M6 10h10" />
          <path d="M6 14h6" />
        </svg>
      </div>
      <div className="study-header__content">
        <h1 className="study-header__title">Study Planner</h1>
        <p className="study-header__subtitle">
          Планувальник навчальних завдань на React 19
        </p>
      </div>
    </header>
  )
}
