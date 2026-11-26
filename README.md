# Study Planner (Lab 11)

Багатосторінковий SPA-застосунок для планування навчальних завдань на базі React 19 та React Router, розширений у межах Лабораторної роботи №11 із застосуванням Declarative Mode маршрутизації, валідації форм через React Hook Form + Zod, автентифікації та авторизації з JWT токенами, query params та route params.

## Технологічний стек

- React 19
- TypeScript 5
- Vite 6
- React Router 7 (React Router v7 / v8 Declarative Mode)
- React Hook Form
- Zod
- SCSS (BEM)
- ESLint 9
- DummyJSON API (Todos & Auth)

## Маршрути застосунку (Declarative Mode)

- `/` — автоматичний редирект на `/tasks`
- `/tasks` — список завдань із фільтрами в query params, пошуком, пагінацією та кнопкою створення «+»
- `/tasks/:taskId` — сторінка деталей завдання з route params, кнопками редагування та видалення
- `/login` — сторінка входу з валідацією форми React Hook Form + Zod
- `/profile` — захищений маршрут (Protected Route), доступний лише після успішної автентифікації
- `*` — сторінка 404 (NotFoundPage)

## Архітектура та функціонал

- `src/layouts/AppLayout.tsx`: спільний каркас сторінок із адаптивною шапкою, навігаційними посиланнями (`NavLink`), статусом користувача та кнопкою швидкого виходу.
- `src/routes/ProtectedRoute.tsx`: декларативний захисний wrapper-компонент, що перенаправляє неавторизованих користувачів на `/login` зі збереженням попереднього маршруту в `location.state`.
- `src/context/AuthContext.tsx`: контекст сесії користувача, відновлення збереженої сесії через `localStorage` та запит до `/auth/me`, збереження `accessToken`.
- `src/api/httpClient.ts`: автоматична передача заголовка `Authorization: Bearer <token>` для всіх авторизованих запитів.
- `src/schemas/authSchema.ts` та `src/schemas/taskSchema.ts`: схеми валідації Zod для форм авторизації та завдань.
- `src/components/TaskFormDialog.tsx`: єдиний універсальний діалоговий компонент для створення завдань (зі сторінки `/tasks`) та редагування (зі сторінки `/tasks/:taskId`).
- `src/pages/TasksPage.tsx`: перенесення фільтрів (`status`, `priority`, `q`, `page`) у URL query params зі збереженням після оновлення сторінки.
- `src/pages/TaskDetailsPage.tsx`: перегляд деталей завдання за динамічним ідентифікатором із відображенням метаданих `createdBy` та `createdAt`.

## Тестові дані для входу

- Ім’я користувача: `emilys`
- Пароль: `emilyspass`

## Змінні середовища

Файл `.env`:

```env
VITE_API_URL=https://dummyjson.com
```

## Команди для запуску

- `npm run dev`: запуск локального сервера розробки
- `npm run build`: перевірка типів TypeScript та збірка бандлу
- `npm run lint`: перевірка коду за допомогою ESLint
- `npm run preview`: попередній перегляд зібраного проєкту
