import type { RequestOptions } from '../types/api'

export class HttpError extends Error {
  public status: number
  public statusText: string
  public data?: unknown

  constructor(status: number, statusText: string, data?: unknown) {
    super(`HTTP ${status}: ${statusText}`)
    this.name = 'HttpError'
    this.status = status
    this.statusText = statusText
    this.data = data
  }
}

export function isAbortError(error: unknown): boolean {
  if (error instanceof DOMException && error.name === 'AbortError') {
    return true
  }
  if (typeof error === 'object' && error !== null && 'name' in error) {
    return (error as { name: string }).name === 'AbortError'
  }
  return false
}

const STORAGE_TOKEN_KEY = 'study_planner_token'

class HttpClient {
  private baseUrl: string
  private token: string | null = null

  constructor(baseUrl?: string) {
    const raw = baseUrl || import.meta.env.VITE_API_URL || 'https://dummyjson.com'
    this.baseUrl = raw.replace(/\/+$/, '')
    try {
      this.token = localStorage.getItem(STORAGE_TOKEN_KEY)
    } catch {
      this.token = null
    }
  }

  public setToken(token: string | null): void {
    this.token = token
    try {
      if (token) {
        localStorage.setItem(STORAGE_TOKEN_KEY, token)
      } else {
        localStorage.removeItem(STORAGE_TOKEN_KEY)
      }
    } catch {
      return
    }
  }

  public getToken(): string | null {
    if (this.token) {
      return this.token
    }
    try {
      this.token = localStorage.getItem(STORAGE_TOKEN_KEY)
      return this.token
    } catch {
      return null
    }
  }

  private buildUrl(endpoint: string, params?: Record<string, string | number | boolean | undefined>): string {
    const cleanEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`
    const url = new URL(`${this.baseUrl}${cleanEndpoint}`)

    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== '') {
          url.searchParams.set(key, String(value))
        }
      })
    }

    return url.toString()
  }

  public async request<T>(endpoint: string, options: RequestOptions = {}): Promise<T> {
    const { params, headers, body, ...rest } = options
    const url = this.buildUrl(endpoint, params)

    const mergedHeaders: HeadersInit = {
      Accept: 'application/json',
      ...headers
    }

    const currentToken = this.getToken()
    if (currentToken && !(mergedHeaders as Record<string, string>)['Authorization']) {
      ;(mergedHeaders as Record<string, string>)['Authorization'] = `Bearer ${currentToken}`
    }

    let finalBody: BodyInit | undefined = undefined
    if (body !== undefined && body !== null) {
      if (typeof body === 'string' || body instanceof FormData || body instanceof Blob) {
        finalBody = body
      } else {
        finalBody = JSON.stringify(body)
        ;(mergedHeaders as Record<string, string>)['Content-Type'] = 'application/json'
      }
    }

    const response = await fetch(url, {
      ...rest,
      headers: mergedHeaders,
      body: finalBody
    })

    if (!response.ok) {
      let errorData: unknown = undefined
      try {
        errorData = await response.json()
      } catch {
        errorData = undefined
      }
      throw new HttpError(response.status, response.statusText, errorData)
    }

    if (response.status === 204) {
      return undefined as T
    }

    const text = await response.text()
    if (!text) {
      return undefined as T
    }

    return JSON.parse(text) as T
  }

  public get<T>(endpoint: string, options?: RequestOptions): Promise<T> {
    return this.request<T>(endpoint, { ...options, method: 'GET' })
  }

  public post<T>(endpoint: string, body?: unknown, options?: RequestOptions): Promise<T> {
    return this.request<T>(endpoint, { ...options, method: 'POST', body: body as BodyInit })
  }

  public put<T>(endpoint: string, body?: unknown, options?: RequestOptions): Promise<T> {
    return this.request<T>(endpoint, { ...options, method: 'PUT', body: body as BodyInit })
  }

  public patch<T>(endpoint: string, body?: unknown, options?: RequestOptions): Promise<T> {
    return this.request<T>(endpoint, { ...options, method: 'PATCH', body: body as BodyInit })
  }

  public delete<T>(endpoint: string, options?: RequestOptions): Promise<T> {
    return this.request<T>(endpoint, { ...options, method: 'DELETE' })
  }
}

export const httpClient = new HttpClient()
