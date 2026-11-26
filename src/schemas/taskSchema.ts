import { z } from 'zod'

export const taskSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, 'Назва завдання є обов’язковою')
    .max(120, 'Назва не повинна перевищувати 120 символів'),
  description: z
    .string()
    .max(500, 'Опис не повинен перевищувати 500 символів'),
  category: z
    .string()
    .trim()
    .min(1, 'Категорія є обов’язковою'),
  priority: z.enum(['low', 'medium', 'high'], {
    message: 'Оберіть коректний пріоритет'
  })
})

export type TaskFormValues = z.infer<typeof taskSchema>
