# Quiz App (MVP)

## Стек
- Next.js 14 + TypeScript
- TailwindCSS
- Prisma ORM + SQLite

## Быстрый старт

```bash
npm install
npm run prisma migrate dev -- --name init
npm run db:seed
npm run dev
```

## Переменные окружения
Создайте `.env` на основе примера:

```bash
cp .env.example .env
```

## Основные маршруты
- `/` — ввод никнейма
- `/subject` — выбор предмета
- `/quiz?subject=...` — игра
- `/result` — итог
- `/leaderboard` — рейтинг
- `/admin` — добавление вопросов

## API
- `POST /api/auth`
- `GET /api/questions?subject=...`
- `POST /api/results`
- `GET /api/leaderboard?range=week|month|all&subject=all|informatics|physics`
- `POST /api/admin/question`
