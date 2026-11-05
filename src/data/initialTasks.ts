import type { Task } from '../types/task'

export const initialTasks: Task[] = [
  {
    id: 1,
    title: 'React Components',
    description: 'Опрацювати базові принципи компонентів React',
    completed: false,
    priority: 'high',
    category: 'React'
  },
  {
    id: 2,
    title: 'TypeScript Exercises',
    description: 'Виконати практичні вправи',
    completed: true,
    priority: 'medium',
    category: 'TypeScript'
  },
  {
    id: 3,
    title: 'JSX Syntax',
    description: 'Вивчити синтаксис розмітки JSX та правила вкладеності',
    completed: false,
    priority: 'low',
    category: 'React'
  },
  {
    id: 4,
    title: 'Props & Callbacks',
    description: 'Опанувати односпрямований потік даних між компонентами',
    completed: true,
    priority: 'medium',
    category: 'React'
  },
  {
    id: 5,
    title: 'State & Events',
    description: 'Реалізувати керування локальним станом через useState',
    completed: false,
    priority: 'high',
    category: 'Architecture'
  }
]
