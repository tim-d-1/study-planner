import { useState, type JSX, type FormEvent, type ChangeEvent } from 'react'
import type { Priority, TaskFormData } from '../types/task'

interface TaskFormProps {
  onAddTask: (data: TaskFormData) => void
}

const DEFAULT_CATEGORIES = ['React', 'TypeScript', 'JavaScript', 'HTML/CSS', 'Алгоритми']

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
      <h2 className="task-form__heading">Створити навчальне завдання</h2>

      <div className="task-form__fields">
        <div className="task-form__field">
          <label htmlFor="task-title" className="task-form__label">
            Назва <span className="task-form__required">*</span>
          </label>
          <input
            id="task-title"
            type="text"
            className={`task-form__input ${error ? 'task-form__input--error' : ''}`}
            placeholder="Наприклад: Опрацювати хук useEffect"
            value={title}
            onChange={handleTitleChange}
          />
          {error && <span className="task-form__error-msg">{error}</span>}
        </div>

        <div className="task-form__field">
          <label htmlFor="task-description" className="task-form__label">
            Опис
          </label>
          <textarea
            id="task-description"
            className="task-form__textarea"
            placeholder="Короткий опис або деталі завдання..."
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
              placeholder="Наприклад: React"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            />
            <div className="task-form__chips">
              {DEFAULT_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`task-form__chip ${
                    category === cat ? 'task-form__chip--active' : ''
                  }`}
                  onClick={() => setCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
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
              <option value="low">Низький (Low)</option>
              <option value="medium">Середній (Medium)</option>
              <option value="high">Високий (High)</option>
            </select>
          </div>
        </div>
      </div>

      <button type="submit" className="task-form__submit">
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <line x1="12" y1="5" x2="12" y2="19" />
          <line x1="5" y1="12" x2="19" y2="12" />
        </svg>
        Додати завдання
      </button>
    </form>
  )
}
