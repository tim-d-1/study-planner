import type { JSX } from 'react'
import { TaskProvider } from './context/TaskContext'
import { Header } from './components/Header'
import { TaskForm } from './components/TaskForm'
import { TaskStats } from './components/TaskStats'
import { TaskFilters } from './components/TaskFilters'
import { TaskList } from './components/TaskList'
import { Toast } from './components/Toast'

export function App(): JSX.Element {
  return (
    <TaskProvider>
      <div className="study-app">
        <div className="study-app__container">
          <Header />
          <TaskForm />
          <TaskStats />
          <TaskFilters />
          <TaskList />
        </div>
        <Toast />
      </div>
    </TaskProvider>
  )
}

export default App
