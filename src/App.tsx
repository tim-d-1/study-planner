import { useState, useEffect, type JSX } from 'react'
import type { Task, TaskFilter, TaskFormData } from './types/task'
import { initialTasks } from './data/initialTasks'
import { Header } from './components/Header'
import { TaskStats } from './components/TaskStats'
import { TaskFilters } from './components/TaskFilters'
import { TaskForm } from './components/TaskForm'
import { TaskList } from './components/TaskList'

const STORAGE_KEY = 'study_planner_tasks'

export function App(): JSX.Element {
  const [tasks, setTasks] = useState<Task[]>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        return JSON.parse(stored) as Task[]
      }
    } catch {
      return initialTasks
    }
    return initialTasks
  })
  const [filter, setFilter] = useState<TaskFilter>('all')

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
    } catch {
      return
    }
  }, [tasks])

  const totalCount = tasks.length
  const completedCount = tasks.filter((t) => t.completed).length
  const activeCount = totalCount - completedCount

  const handleAddTask = (data: TaskFormData) => {
    const newTask: Task = {
      id: Date.now(),
      ...data,
      completed: false
    }
    setTasks((prev) => [newTask, ...prev])
  }

  const handleToggleTask = (id: number) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    )
  }

  const handleDeleteTask = (id: number) => {
    setTasks((prev) => prev.filter((task) => task.id !== id))
  }

  const visibleTasks = tasks.filter((task) => {
    if (filter === 'completed') return task.completed
    if (filter === 'active') return !task.completed
    return true
  })

  return (
    <div className="study-app">
      <div className="study-app__container">
        <Header />
        <TaskForm onAddTask={handleAddTask} />
        <TaskStats
          total={totalCount}
          completed={completedCount}
          active={activeCount}
        />
        <TaskFilters
          currentFilter={filter}
          onFilterChange={setFilter}
        />
        <TaskList
          tasks={visibleTasks}
          totalTasksCount={totalCount}
          onToggle={handleToggleTask}
          onDelete={handleDeleteTask}
        />
      </div>
    </div>
  )
}

export default App
