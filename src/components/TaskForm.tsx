import { useState, type JSX, type FormEvent, type ChangeEvent } from 'react'
import type { Priority, Task, TaskFormData } from '../types/task'
import { useTaskContext } from '../hooks/useTaskContext'
import './TaskForm.scss'

interface TaskFormInnerProps {
  editingTask: Task | null
  onAdd: (data: TaskFormData) => void
  onUpdate: (id: number, data: TaskFormData) => void
  onCancel: () => void
  onValidationError: (msg: string) => void
}

function TaskFormInner({
  editingTask,
  onAdd,
  onUpdate,
  onCancel,
  onValidationError
}: TaskFormInnerProps): JSX.Element {
  const [title, setTitle] = useState(editingTask ? editingTask.title : '')
  const [description, setDescription] = useState(editingTask ? editingTask.description : '')
  const [category, setCategory] = useState(editingTask ? editingTask.category : '')
  const [priority, setPriority] = useState<Priority>(editingTask ? editingTask.priority : 'medium')
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (!title.trim()) {
      const errorMsg = 'Назва завдання є обов’язковою'
      setError(errorMsg)
      onValidationError(errorMsg)
      return
    }

    const payload: TaskFormData = {
      title: title.trim(),
      description: description.trim(),
      category: category.trim() || 'Загальне',
      priority
    }

    if (editingTask) {
      onUpdate(editingTask.id, payload)
      return
    }

    onAdd(payload)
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
    <form
      className={`task-form ${editingTask ? 'task-form--editing' : ''}`}
      onSubmit={handleSubmit}
    >
      <h2 className="task-form__heading">
        {editingTask ? 'Редагувати завдання' : 'Додати нове завдання'}
      </h2>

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

      <div className="task-form__actions">
        <button type="submit" className="task-form__submit">
          {editingTask ? 'Зберегти зміни' : 'Додати'}
        </button>
        {editingTask && (
          <button
            type="button"
            className="task-form__cancel"
            onClick={onCancel}
          >
            Скасувати
          </button>
        )}
      </div>
    </form>
  )
}

export function TaskForm(): JSX.Element {
  const { editingTask, addTask, updateTask, cancelEdit, showToast } = useTaskContext()

  return (
    <TaskFormInner
      key={editingTask ? editingTask.id : 'create'}
      editingTask={editingTask}
      onAdd={addTask}
      onUpdate={updateTask}
      onCancel={cancelEdit}
      onValidationError={(msg) => showToast(msg, 'error')}
    />
  )
}
