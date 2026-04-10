# Dansk Træner — Telegram Mini App

## Крок 1: Завантаж на Vercel

1. Іди на https://vercel.com → Sign Up (через GitHub або email)
2. Натисни **Add New → Project**
3. Вибери **"Upload folder"** і завантаж цю папку `dansk-trainer`
4. Vercel автоматично визначить Vite + React
5. Натисни **Deploy**
6. Отримаєш посилання типу: `https://dansk-trainer-xxx.vercel.app`

## Крок 2: Створи Telegram бота

1. Відкрий Telegram → знайди **@BotFather**
2. Напиши `/newbot`
3. Введи назву: `Dansk Træner`
4. Введи username: `dansktraener_bot` (або будь-який вільний)
5. Отримаєш **токен** — збережи його

## Крок 3: Підключи Mini App до бота

1. У BotFather напиши `/newapp`
2. Вибери свого бота
3. Введи назву: `Dansk Træner`
4. Введи URL свого сайту з Vercel (з кроку 1)
5. Завантаж іконку (будь-яке фото 640x640)

## Крок 4: Поділись з однокласниками

Після налаштування бот матиме кнопку **"Відкрити додаток"**.
Просто поділись посиланням на бота: `t.me/твій_бот_username`

---

## Локальний запуск (для тестування)

```bash
npm install
npm run dev
```

Відкрий http://localhost:5173
