# TaskFlow — Менеджер задач

Демонстраційний застосунок для курсової роботи.  
Стек: **React 18 · TypeScript · Redux Toolkit · TanStack Query · React Hook Form · Zod · Tailwind CSS · json-server**

---

## Запуск

### 1. Встановити залежності
```bash
npm install
```

### 2. Запустити (клієнт + mock API одночасно)
```bash
npm run dev
```

Відкрити у браузері: **http://localhost:5173**  
Mock API працює на: **http://localhost:3001**

---

## Структура проекту

```
src/
├── api/              # axios-клієнт, функції запитів
├── app/              # Redux store
├── features/
│   ├── auth/         # Авторизація (Redux slice + LoginPage)
│   ├── tasks/        # Задачі (хуки, компоненти, uiSlice)
│   └── projects/     # Проекти та теги
└── shared/
    ├── types/        # TypeScript інтерфейси
    ├── ui/           # Перевикористовувані UI-компоненти
    └── utils/        # Утиліти (форматування, константи)
```

## Функціонал

- ✅ Kanban-дошка (Todo / In Progress / Done)
- ✅ Створення, редагування, видалення задач
- ✅ Пріоритети (низький / середній / високий / терміново)
- ✅ Фільтрація та сортування
- ✅ Проекти та теги
- ✅ Дашборд зі статистикою
- ✅ Авторизація (localStorage)
- ✅ Mock API через json-server
