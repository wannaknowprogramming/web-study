# Лабораторная работа №6 — SSO через Google

Приложение использует Google Identity Services. После входа Google возвращает credential-токен, из которого приложение получает имя, email и фотографию пользователя. Данные профиля сохраняются в `localStorage`, чтобы показать состояние авторизации после обновления страницы.

## Настройка

1. В Google Cloud Console создайте OAuth Client ID типа **Web application**.
2. Добавьте адрес `http://localhost:5176` в Authorized JavaScript origins.
3. Скопируйте `.env.example` в `.env.local` и вставьте Client ID:

```bash
cp .env.example .env.local
```

4. Установите зависимости и запустите приложение:

```bash
npm install
npm run dev
```

Client ID является публичным идентификатором. Секрет OAuth в браузерный проект добавлять нельзя.
