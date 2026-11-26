import { useState, useEffect, type JSX } from 'react'
import { useLocation, useNavigate } from 'react-router'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { loginSchema, type LoginFormValues } from '../schemas/authSchema'
import { useAuth } from '../hooks/useAuth'
import './LoginPage.scss'

export function LoginPage(): JSX.Element {
  const { login, isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [serverError, setServerError] = useState<string | null>(null)

  const from = (location.state as { from?: { pathname: string } })?.from?.pathname || '/tasks'

  useEffect(() => {
    if (isAuthenticated) {
      navigate(from, { replace: true })
    }
  }, [isAuthenticated, navigate, from])

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: '',
      password: ''
    }
  })

  const onSubmit = async (data: LoginFormValues) => {
    setServerError(null)
    try {
      await login(data)
      navigate(from, { replace: true })
    } catch {
      setServerError('Помилка автентифікації. Перевірте правильність імені користувача та пароля.')
    }
  }

  return (
    <div className="login-page">
      <div className="login-page__card">
        <h2 className="login-page__title">Вхід у Study Planner</h2>
        <p className="login-page__subtitle">
          Увійдіть для створення, редагування та видалення завдань
        </p>

        {serverError && (
          <div className="login-page__error-banner" role="alert">
            {serverError}
          </div>
        )}

        <form className="login-page__form" onSubmit={handleSubmit(onSubmit)}>
          <div className="login-page__field">
            <label htmlFor="login-username" className="login-page__label">
              Ім’я користувача
            </label>
            <input
              id="login-username"
              type="text"
              autoComplete="username"
              className={`login-page__input ${
                errors.username ? 'login-page__input--error' : ''
              }`}
              placeholder="Наприклад: emilys"
              disabled={isSubmitting}
              {...register('username')}
            />
            {errors.username && (
              <span className="login-page__error">{errors.username.message}</span>
            )}
          </div>

          <div className="login-page__field">
            <label htmlFor="login-password" className="login-page__label">
              Пароль
            </label>
            <input
              id="login-password"
              type="password"
              autoComplete="current-password"
              className={`login-page__input ${
                errors.password ? 'login-page__input--error' : ''
              }`}
              placeholder="Введіть щонайменше 6 символів"
              disabled={isSubmitting}
              {...register('password')}
            />
            {errors.password && (
              <span className="login-page__error">{errors.password.message}</span>
            )}
          </div>

          <button
            type="submit"
            className="login-page__submit-btn"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Вхід...' : 'Увійти'}
          </button>
        </form>

        <div className="login-page__hint">
          Тестові дані API: <code>emilys</code> / <code>emilyspass</code>
        </div>
      </div>
    </div>
  )
}
