import { useEffect, type JSX } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { taskSchema, type TaskFormValues } from '../schemas/taskSchema'
import type { TaskFormDialogProps } from '../types/task'
import './TaskFormDialog.scss'

export function TaskFormDialog({
  open,
  mode,
  task,
  onClose,
  onSubmit
}: TaskFormDialogProps): JSX.Element | null {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm<TaskFormValues>({
    resolver: zodResolver(taskSchema),
    defaultValues: {
      title: '',
      description: '',
      category: 'Загальне',
      priority: 'medium'
    }
  })

  useEffect(() => {
    if (open) {
      if (mode === 'edit' && task) {
        reset({
          title: task.title,
          description: task.description,
          category: task.category,
          priority: task.priority
        })
      } else {
        reset({
          title: '',
          description: '',
          category: 'Загальне',
          priority: 'medium'
        })
      }
    }
  }, [open, mode, task, reset])

  useEffect(() => {
    if (!open) {
      return
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [open, onClose])

  if (!open) {
    return null
  }

  const handleFormSubmit = async (values: TaskFormValues) => {
    await onSubmit({
      title: values.title.trim(),
      description: values.description.trim(),
      category: values.category.trim() || 'Загальне',
      priority: values.priority
    })
  }

  const titleText = mode === 'edit' ? 'Редагувати завдання' : 'Створити нове завдання'
  const submitText = isSubmitting
    ? 'Збереження...'
    : mode === 'edit'
      ? 'Зберегти зміни'
      : 'Створити завдання'

  return (
    <div
      className="task-dialog"
      role="dialog"
      aria-modal="true"
      aria-labelledby="task-dialog-title"
    >
      <div className="task-dialog__backdrop" onClick={onClose} />
      <div className="task-dialog__content">
        <div className="task-dialog__header">
          <h2 id="task-dialog-title" className="task-dialog__title">
            {titleText}
          </h2>
          <button
            type="button"
            className="task-dialog__close-btn"
            onClick={onClose}
            aria-label="Закрити"
            disabled={isSubmitting}
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit(handleFormSubmit)}>
          <div className="task-dialog__body">
            <div className="task-dialog__field">
              <label htmlFor="task-form-title" className="task-dialog__label">
                Назва завдання *
              </label>
              <input
                id="task-form-title"
                type="text"
                className={`task-dialog__input ${
                  errors.title ? 'task-dialog__input--error' : ''
                }`}
                placeholder="Введіть назву завдання"
                disabled={isSubmitting}
                {...register('title')}
              />
              {errors.title && (
                <span className="task-dialog__error">{errors.title.message}</span>
              )}
            </div>

            <div className="task-dialog__field">
              <label htmlFor="task-form-description" className="task-dialog__label">
                Опис завдання
              </label>
              <textarea
                id="task-form-description"
                className={`task-dialog__textarea ${
                  errors.description ? 'task-dialog__textarea--error' : ''
                }`}
                placeholder="Введіть опис завдання (необов'язково)"
                disabled={isSubmitting}
                {...register('description')}
              />
              {errors.description && (
                <span className="task-dialog__error">{errors.description.message}</span>
              )}
            </div>

            <div className="task-dialog__row">
              <div className="task-dialog__field">
                <label htmlFor="task-form-category" className="task-dialog__label">
                  Категорія *
                </label>
                <input
                  id="task-form-category"
                  type="text"
                  className={`task-dialog__input ${
                    errors.category ? 'task-dialog__input--error' : ''
                  }`}
                  placeholder="Наприклад: Програмування"
                  disabled={isSubmitting}
                  {...register('category')}
                />
                {errors.category && (
                  <span className="task-dialog__error">{errors.category.message}</span>
                )}
              </div>

              <div className="task-dialog__field">
                <label htmlFor="task-form-priority" className="task-dialog__label">
                  Пріоритет *
                </label>
                <select
                  id="task-form-priority"
                  className="task-dialog__select"
                  disabled={isSubmitting}
                  {...register('priority')}
                >
                  <option value="low">Низький</option>
                  <option value="medium">Середній</option>
                  <option value="high">Високий</option>
                </select>
                {errors.priority && (
                  <span className="task-dialog__error">{errors.priority.message}</span>
                )}
              </div>
            </div>
          </div>

          <div className="task-dialog__footer">
            <button
              type="button"
              className="task-dialog__btn"
              onClick={onClose}
              disabled={isSubmitting}
            >
              Скасувати
            </button>
            <button
              type="submit"
              className="task-dialog__btn task-dialog__btn--primary"
              disabled={isSubmitting}
            >
              {submitText}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
