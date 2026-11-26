import type { JSX } from 'react'
import { NavLink, Link, Outlet, useNavigate } from 'react-router'
import { useAuth } from '../hooks/useAuth'
import { Toast } from '../components/Toast'
import './AppLayout.scss'

export function AppLayout(): JSX.Element {
  const { user, isAuthenticated, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="app-layout">
      <header className="app-layout__header">
        <div className="app-layout__header-inner">
          <Link to="/tasks" className="app-layout__brand">
            <h1 className="app-layout__title">Study Planner</h1>
            <p className="app-layout__subtitle">
              Планувальник навчальних завдань
            </p>
          </Link>

          <nav className="app-layout__nav" aria-label="Головна навігація">
            <NavLink
              to="/tasks"
              className={({ isActive }) =>
                `app-layout__link ${isActive ? 'app-layout__link--active' : ''}`
              }
            >
              Завдання
            </NavLink>

            <NavLink
              to="/profile"
              className={({ isActive }) =>
                `app-layout__link ${isActive ? 'app-layout__link--active' : ''}`
              }
            >
              Профіль
            </NavLink>

            <div className="app-layout__auth">
              {isAuthenticated && user ? (
                <>
                  <span className="app-layout__user-badge">
                    {user.firstName || user.username}
                  </span>
                  <button
                    type="button"
                    className="app-layout__logout-btn"
                    onClick={handleLogout}
                  >
                    Вийти
                  </button>
                </>
              ) : (
                <NavLink
                  to="/login"
                  className={({ isActive }) =>
                    `app-layout__link ${isActive ? 'app-layout__link--active' : ''}`
                  }
                >
                  Увійти
                </NavLink>
              )}
            </div>
          </nav>
        </div>
      </header>

      <main className="app-layout__main">
        <Outlet />
      </main>

      <Toast />
    </div>
  )
}
