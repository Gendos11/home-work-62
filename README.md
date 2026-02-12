# Home Work 62: Express + PUG + EJS

Серверний застосунок на `Express`, який демонструє використання двох шаблонізаторів:
- `PUG` для маршрутів користувачів
- `EJS` для маршрутів статей

## Функціональність

- Відображення списку користувачів та деталей користувача через PUG.
- Відображення списку статей та деталей статті через EJS.
- Обробка випадків, коли користувач або стаття не знайдені.
- Спільні CSS-стилі для покращеного вигляду сторінок.

## Технології

- Node.js
- Express
- PUG
- EJS
- CSS

## Встановлення

1. Клонувати репозиторій:

```bash
git clone <your-repository-url>
cd home-work-62
```

2. Встановити залежності:

```bash
npm install
```

## Запуск

Запуск у звичайному режимі:

```bash
npm start
```

Запуск у dev-режимі (з авто-перезапуском):

```bash
npm run dev
```

Сервер стартує на:
- `http://localhost:3000` (або порт з `PORT`)

## Опис маршрутів

- `GET /`
  - Редирект на `/users`

- `GET /users`
  - Список користувачів (рендер через `PUG`)

- `GET /users/:userId`
  - Деталі конкретного користувача за ID (рендер через `PUG`)
  - Якщо ID не існує: сторінка `User Not Found`

- `GET /articles`
  - Список статей (рендер через `EJS`)

- `GET /articles/:articleId`
  - Деталі конкретної статті за ID (рендер через `EJS`)
  - Якщо ID не існує: сторінка `Article Not Found`

- `GET *`
  - Загальна 404 сторінка для інших маршрутів

## Структура проєкту

```text
.
├── public/
│   └── css/
│       └── styles.css
├── views/
│   ├── articles/
│   │   ├── details.ejs
│   │   ├── list.ejs
│   │   └── not-found.ejs
│   ├── users/
│   │   ├── details.pug
│   │   ├── list.pug
│   │   └── not-found.pug
│   └── not-found.pug
├── server.js
├── package.json
└── README.md
```

## Перевірка

Після запуску відкрийте в браузері:
- `http://localhost:3000/users`
- `http://localhost:3000/users/1`
- `http://localhost:3000/articles`
- `http://localhost:3000/articles/1`
