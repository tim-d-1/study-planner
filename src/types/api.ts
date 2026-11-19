export interface ApiTodo {
  id: number
  todo: string
  completed: boolean
  userId: number
  isDeleted?: boolean
  deletedOn?: string
}

export interface TodosApiResponse {
  todos: ApiTodo[]
  total: number
  skip: number
  limit: number
}

export interface RequestOptions extends RequestInit {
  params?: Record<string, string | number | boolean | undefined>
}

export interface GetTasksParams {
  limit?: number
  skip?: number
  q?: string
  signal?: AbortSignal
}
