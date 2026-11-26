import {
  useState,
  useEffect,
  useCallback,
  useMemo,
  type ReactNode,
  type JSX
} from 'react'
import type { AuthContextValue, AuthUser, LoginCredentials, LoginResponse } from '../types/auth'
import { httpClient } from '../api/httpClient'
import { AuthContext } from './authContextDef'

const STORAGE_USER_KEY = 'study_planner_user'

interface AuthProviderProps {
  children: ReactNode
}

function loadStoredUser(): AuthUser | null {
  try {
    const raw = localStorage.getItem(STORAGE_USER_KEY)
    if (raw) {
      return JSON.parse(raw) as AuthUser
    }
  } catch {
    return null
  }
  return null
}

export function AuthProvider({ children }: AuthProviderProps): JSX.Element {
  const [token, setToken] = useState<string | null>(() => httpClient.getToken())
  const [user, setUser] = useState<AuthUser | null>(loadStoredUser)
  const [isLoading, setIsLoading] = useState<boolean>(true)

  const logout = useCallback((): void => {
    httpClient.setToken(null)
    setToken(null)
    setUser(null)
    try {
      localStorage.removeItem(STORAGE_USER_KEY)
    } catch {
      return
    }
  }, [])

  useEffect(() => {
    const storedToken = httpClient.getToken()
    if (!storedToken) {
      setIsLoading(false)
      return
    }

    httpClient
      .get<AuthUser>('/auth/me')
      .then((userData) => {
        setUser(userData)
        try {
          localStorage.setItem(STORAGE_USER_KEY, JSON.stringify(userData))
        } catch {
          return
        }
      })
      .catch(() => {
        logout()
      })
      .finally(() => {
        setIsLoading(false)
      })
  }, [logout])

  const login = useCallback(async (credentials: LoginCredentials): Promise<void> => {
    const response = await httpClient.post<LoginResponse>('/auth/login', credentials)
    const { accessToken, ...userData } = response
    httpClient.setToken(accessToken)
    setToken(accessToken)
    setUser(userData)
    try {
      localStorage.setItem(STORAGE_USER_KEY, JSON.stringify(userData))
    } catch {
      return
    }
  }, [])

  const isAuthenticated = Boolean(token && user)

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      token,
      isAuthenticated,
      isLoading,
      login,
      logout
    }),
    [user, token, isAuthenticated, isLoading, login, logout]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
