import { httpClient } from '../api/httpClient'
import type { ApiTodo, GetTasksParams, TodosApiResponse } from '../types/api'
import type { Priority, Task, TaskFormData } from '../types/task'

interface ClientTaskMetadata {
  description?: string
  category?: string
  priority?: Priority
  createdBy?: string
  createdAt?: string
}

const metadataStore = new Map<number, ClientTaskMetadata>()
const clientCreatedTasks = new Map<number, Task>()

function toTask(dto: ApiTodo, metadata?: ClientTaskMetadata): Task {
  return {
    id: dto.id,
    title: dto.todo,
    description: metadata?.description || '',
    completed: dto.completed,
    priority: metadata?.priority || 'medium',
    category: metadata?.category || 'Загальне',
    userId: dto.userId,
    createdBy: metadata?.createdBy || (dto.userId === 1 ? 'Emily Johnson (emilys)' : `Користувач №${dto.userId}`),
    createdAt: metadata?.createdAt || '2026-11-20'
  }
}

export interface TaskRepository {
  getAll(params?: GetTasksParams): Promise<{
    tasks: Task[]
    total: number
    skip: number
    limit: number
  }>
  getById(id: number, options?: { signal?: AbortSignal }): Promise<Task>
  create(data: TaskFormData, createdBy?: string): Promise<Task>
  update(id: number, data: Partial<Task>): Promise<Task>
  delete(id: number): Promise<void>
}

class DummyJsonTaskRepository implements TaskRepository {
  public async getAll(params: GetTasksParams = {}): Promise<{
    tasks: Task[]
    total: number
    skip: number
    limit: number
  }> {
    const { limit = 10, skip = 0, q, signal } = params

    if (q && q.trim()) {
      const response = await httpClient.get<TodosApiResponse>('/todos/search', {
        params: { q: q.trim(), limit, skip },
        signal
      })
      const tasks = response.todos.map((todo) => toTask(todo, metadataStore.get(todo.id)))
      return {
        tasks,
        total: response.total,
        skip: response.skip,
        limit: response.limit
      }
    }

    const response = await httpClient.get<TodosApiResponse>('/todos', {
      params: { limit, skip },
      signal
    })

    const tasks = response.todos.map((todo) => toTask(todo, metadataStore.get(todo.id)))
    return {
      tasks,
      total: response.total,
      skip: response.skip,
      limit: response.limit
    }
  }

  public async getById(id: number, options?: { signal?: AbortSignal }): Promise<Task> {
    if (clientCreatedTasks.has(id)) {
      return clientCreatedTasks.get(id)!
    }

    const response = await httpClient.get<ApiTodo>(`/todos/${id}`, {
      signal: options?.signal
    })

    return toTask(response, metadataStore.get(id))
  }

  public async create(data: TaskFormData, createdBy?: string): Promise<Task> {
    const response = await httpClient.post<ApiTodo>('/todos/add', {
      todo: data.title,
      completed: false,
      userId: 1
    })

    const uniqueId = clientCreatedTasks.has(response.id) || response.id === 255 ? Date.now() : response.id
    const creator = createdBy || 'Emily Johnson (emilys)'
    const now = new Date().toISOString().split('T')[0]

    const task: Task = {
      id: uniqueId,
      title: data.title,
      description: data.description,
      completed: false,
      priority: data.priority,
      category: data.category,
      userId: response.userId,
      createdBy: creator,
      createdAt: now
    }

    metadataStore.set(uniqueId, {
      description: data.description,
      category: data.category,
      priority: data.priority,
      createdBy: creator,
      createdAt: now
    })

    clientCreatedTasks.set(uniqueId, task)
    return task
  }

  public async update(id: number, data: Partial<Task>): Promise<Task> {
    if (clientCreatedTasks.has(id)) {
      const existing = clientCreatedTasks.get(id)!
      const updated: Task = {
        ...existing,
        ...data
      }
      clientCreatedTasks.set(id, updated)
      metadataStore.set(id, {
        description: updated.description,
        category: updated.category,
        priority: updated.priority,
        createdBy: updated.createdBy,
        createdAt: updated.createdAt
      })
      return updated
    }

    const apiPayload: { todo?: string; completed?: boolean } = {}
    if (data.title !== undefined) {
      apiPayload.todo = data.title
    }
    if (data.completed !== undefined) {
      apiPayload.completed = data.completed
    }

    const response = await httpClient.put<ApiTodo>(`/todos/${id}`, apiPayload)

    const existingMeta = metadataStore.get(id) || {}
    const updatedMeta: ClientTaskMetadata = {
      description: data.description !== undefined ? data.description : existingMeta.description,
      category: data.category !== undefined ? data.category : existingMeta.category,
      priority: data.priority !== undefined ? data.priority : existingMeta.priority,
      createdBy: existingMeta.createdBy || 'Emily Johnson (emilys)',
      createdAt: existingMeta.createdAt || '2026-11-20'
    }
    metadataStore.set(id, updatedMeta)

    return toTask(response, updatedMeta)
  }

  public async delete(id: number): Promise<void> {
    if (clientCreatedTasks.has(id)) {
      clientCreatedTasks.delete(id)
      metadataStore.delete(id)
      return
    }

    await httpClient.delete<ApiTodo>(`/todos/${id}`)
    metadataStore.delete(id)
  }
}

export const taskRepository: TaskRepository = new DummyJsonTaskRepository()
