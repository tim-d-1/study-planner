import { useState, type JSX } from 'react'
import type { Task, TaskFilter, TaskFormData } from './types/task'
import { initialTasks } from './data/initialTasks'
import { Header } from './components/Header'
import { TaskStats } from './components/TaskStats'
import { TaskFilters } from './components/TaskFilters'
import { TaskForm } from './components/TaskForm'
import { TaskList } from './components/TaskList'

const PRIORITY_ORDER: Record<Task['priority'], number> = {
  high: 3,
  medium: 2,
  low: 1
}

export function App(): JSX.Element {
  const [tasks, setTasks] = useState<Task[]>(initialTasks)
  const [filter, setFilter] = useState<TaskFilter>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [sortByPriority, setSortByPriority] = useState(false)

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

  const handleClearCompleted = () => {
    setTasks((prev) => prev.filter((task) => !task.completed))
  }

  const normalizedQuery = searchQuery.trim().toLowerCase()

  const visibleTasks = tasks
    .filter((task) => {
      if (filter === 'completed') return task.completed
      if (filter === 'active') return !task.completed
      return true
    })
    .filter((task) => {
      if (!normalizedQuery) return true
      return (
        task.title.toLowerCase().includes(normalizedQuery) ||
        task.category.toLowerCase().includes(normalizedQuery)
      )
    })
    .sort((a, b) => {
      if (!sortByPriority) return 0
      return PRIORITY_ORDER[b.priority] - PRIORITY_ORDER[a.priority]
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
          totalCount={totalCount}
          completedCount={completedCount}
          activeCount={activeCount}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          sortByPriority={sortByPriority}
          onToggleSortByPriority={() => setSortByPriority((prev) => !prev)}
          onClearCompleted={handleClearCompleted}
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
