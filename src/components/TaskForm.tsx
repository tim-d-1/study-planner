import { useState, type JSX, type FormEvent, type ChangeEvent } from 'react'
import type { Priority, TaskFormData } from '../types/task'

interface TaskFormProps {
  onAddTask: (data: TaskFormData) => void
}

export function TaskForm({ onAddTask }: TaskFormProps): JSX.Element {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [category, setCategory] = useState('')
  const [priority, setPriority] = useState<Priority>('medium')
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (!title.trim()) {
      setError('Назва завдання є обов’язковою')
      return
    }

    onAddTask({
      title: title.trim(),
      description: description.trim(),
      category: category.trim() || 'Загальне',
      priority
    })

    setTitle('')
    setDescription('')
    setCategory('')
    setPriority('medium')
    setError(null)
  }

  const handleTitleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setTitle(e.target.value)
    if (error && e.target.value.trim()) {
      setError(null)
    }
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <h2 className="task-form__heading">Додати нове завдання</h2>

      <div className="task-form__field">
        <label htmlFor="task-title" className="task-form__label">
          Назва *
        </label>
        <input
          id="task-title"
          type="text"
          className={`task-form__input ${error ? 'task-form__input--error' : ''}`}
          placeholder="Введіть назву завдання"
          value={title}
          onChange={handleTitleChange}
        />
        {error && <span className="task-form__error">{error}</span>}
      </div>

      <div className="task-form__field">
        <label htmlFor="task-description" className="task-form__label">
          Опис
        </label>
        <textarea
          id="task-description"
          className="task-form__textarea"
          placeholder="Введіть опис завдання"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>

      <div className="task-form__row">
        <div className="task-form__field">
          <label htmlFor="task-category" className="task-form__label">
            Категорія
          </label>
          <input
            id="task-category"
            type="text"
            className="task-form__input"
            placeholder="Введіть категорію"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          />
        </div>

        <div className="task-form__field">
          <label htmlFor="task-priority" className="task-form__label">
            Пріоритет
          </label>
          <select
            id="task-priority"
            className="task-form__select"
            value={priority}
            onChange={(e) => setPriority(e.target.value as Priority)}
          >
            <option value="low">Низький</option>
            <option value="medium">Середній</option>
            <option value="high">Високий</option>
          </select>
        </div>
      </div>

      <button type="submit" className="task-form__submit">
        Додати
      </button>
    </form>
  )
}
