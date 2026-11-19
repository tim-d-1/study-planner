# Study Planner (Lab 10)

Навчальний застосунок для планування навчальних завдань, розширений у межах Лабораторної роботи №10 із інтеграцією REST API, реалізацією API layer, Repository Pattern, пагінації, асинхронних станів та скасування HTTP-запитів через AbortController.

## Технологічний стек

- React 19
- TypeScript 5
- Vite 6
- SCSS (BEM)
- ESLint 9
- DummyJSON Todos API (`https://dummyjson.com/todos`)

## Архітектура та функціонал

- `src/api/httpClient.ts`: базовий HTTP-клієнт над Fetch API з підтримкою базового URL із змінних оточення, централізованою обробкою помилок (`HttpError`), автоматичним парсингом JSON та підтримкою `AbortSignal`.
- `src/repositories/taskRepository.ts`: реалізація Repository Pattern для роботи з задачами (`getAll`, `getById`, `create`, `update`, `delete`). Виконує маппінг між DTO (`ApiTodo`) та доменною моделлю (`Task`), приховує деталі ендпоінтів від UI.
- `src/context/TaskContext.tsx`: провайдер для координації server state та UI-стану, оптимістичного оновлення статусу виконання, синхронізації `document.title` та керування сповіщеннями.
- `src/components/TaskList.tsx`: відображення списку з обробкою станів: Loading (спінер), Error (повідомлення з кнопкою «Спробувати ще»), Empty («Завдань не знайдено») та Success.
- `src/components/TaskDetailsModal.tsx`: модальне вікно для перегляду деталей окремого завдання через `taskRepository.getById(id)` з можливістю скасування запиту через `AbortController`.
- `src/components/ConfirmDeleteModal.tsx`: модальне вікно підтвердження видалення завдання (без використання системного `alert`).
- `src/components/Pagination.tsx`: компонент пагінації з автоматичним скасуванням незавершеного попереднього запиту при перемиканні сторінок.
- `src/components/TaskFilters.tsx`: фільтрація за статусом та поле швидкого пошуку із вбудованим debounce.
- `src/components/TaskForm.tsx`: форма додавання та редагування завдань з валідацією та індикатором збереження.
- `src/components/Toast.tsx`: спливаючі повідомлення для інформування про успішні операції та помилки.

## Змінні середовища

Файл `.env` (створюється локально на основі `.env.example`):

```env
VITE_API_URL=https://dummyjson.com
```

## Команди для запуску

- `npm run dev`: запуск локального сервера розробки
- `npm run build`: перевірка типів TypeScript та збірка бандлу
- `npm run lint`: перевірка коду за допомогою ESLint
- `npm run preview`: попередній перегляд зібраного проєкту
