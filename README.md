# Study Planner (Lab 09)

Навчальний застосунок для планування навчальних завдань, розширений у межах Лабораторної роботи №9 із застосуванням Context API, `useReducer`, `useEffect` та власних хуків (Custom Hooks).

## Технологічний стек

- React 19
- TypeScript 5
- Vite 6
- SCSS (BEM, модульне розділення за компонентами)
- ESLint 9

## Архітектура та нові можливості

- `src/reducers/taskReducer.ts`: чистий reducer для керування станом завдань (`add`, `toggle`, `update`, `requestDelete`, `confirmDelete`, `undoDelete`, `requestClearCompleted`, `confirmClearCompleted`, `undoClearCompleted`, `reset`, `syncFromStorage`)
- `src/context/TaskContext.tsx`: `TaskContext` та `TaskProvider` з ініціалізацією `tasks` з `localStorage`, побічними ефектами синхронізації зі сховищем, синхронізацією `document.title`, обробкою 5-секундного таймера Undoable Delete та міжканальною `storage`-синхронізацією
- `src/hooks/useTaskContext.ts`: кастомний хук доступу до контексту з перевіркою наявності `TaskProvider`
- `src/hooks/useLocalStorage.ts`: універсальний кастомний хук для збереження стану в `localStorage` (використовується для активного фільтра)
- `src/components/TaskForm.tsx`: підтримка створення та редагування існуючого завдання
- `src/components/Toast.tsx`: власний компонент сповіщень з візуальним 5-секундним прогрес-баром та кнопкою скасування («Undo»)
- `src/components/TaskFilters.tsx`: фільтри («Всі», «Не виконані», «Виконані»), кнопки «Очистити виконані» (з undo-flow) та «Скинути дані»

## Команди для запуску

- `npm run dev`: запуск локального сервера розробки
- `npm run build`: перевірка типів TypeScript та збірка бандлу
- `npm run lint`: перевірка коду за допомогою ESLint
- `npm run preview`: попередній перегляд зібраного проєкту
