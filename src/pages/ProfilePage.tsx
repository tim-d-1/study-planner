import type { JSX } from 'react'
import { useNavigate } from 'react-router'
import { useAuth } from '../hooks/useAuth'
import './ProfilePage.scss'

export function ProfilePage(): JSX.Element {
  const { user, isAuthenticated, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  if (!user) {
    return (
      <div className="profile-page">
        <div className="profile-page__card">
          <p>Дані користувача не знайдено.</p>
        </div>
      </div>
    )
  }

  const fullName = `${user.firstName || ''} ${user.lastName || ''}`.trim() || user.username

  return (
    <div className="profile-page">
      <div className="profile-page__card">
        <div className="profile-page__header">
          {user.image ? (
            <img
              src={user.image}
              alt={user.username}
              className="profile-page__avatar"
            />
          ) : (
            <div className="profile-page__avatar" />
          )}

          <div className="profile-page__user-info">
            <h2 className="profile-page__name">{fullName}</h2>
            <p className="profile-page__username">@{user.username}</p>
          </div>
        </div>

        <div className="profile-page__details">
          <div className="profile-page__row">
            <span className="profile-page__label">Статус сесії</span>
            <span className="profile-page__value profile-page__value--badge">
              {isAuthenticated ? 'Авторизовано' : 'Гість'}
            </span>
          </div>

          <div className="profile-page__row">
            <span className="profile-page__label">Електронна пошта</span>
            <span className="profile-page__value">{user.email || 'Не вказано'}</span>
          </div>

          <div className="profile-page__row">
            <span className="profile-page__label">ID користувача в API</span>
            <span className="profile-page__value">{user.id}</span>
          </div>

          {user.gender && (
            <div className="profile-page__row">
              <span className="profile-page__label">Стать</span>
              <span className="profile-page__value">{user.gender}</span>
            </div>
          )}
        </div>

        <div className="profile-page__actions">
          <button
            type="button"
            className="profile-page__logout-btn"
            onClick={handleLogout}
          >
            Вийти з профілю
          </button>
        </div>
      </div>
    </div>
  )
}
