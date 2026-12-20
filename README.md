# Молния — Digital Platform

Цифровая платформа АНО ФСО «Молния» (Железногорск, Красноярский край).

## Стек
- React 18 + Vite
- Lucide React
- Vercel для публикации
- Supabase (подготовлена интеграция и начальная схема; для активации нужны URL и публичный ключ проекта)

## Разделы сайта
- Главная — /
- SPORT — /sport
- MEDIA — /media
- PEOPLE — /people
- COMMUNITY — /community (раздел сообщества и волонтёрства)
- COFFEE — /coffee
- PARTNERS — /partners

## Локальный запуск
1. Установить Node.js LTS.
2. Выполнить npm install.
3. Скопировать .env.example в .env.local.
4. Для работы без базы данных оставить переменные Supabase пустыми. Для подключения Supabase заполнить VITE_SUPABASE_URL и VITE_SUPABASE_ANON_KEY значениями из настроек проекта.
5. Выполнить npm run dev.

Сборка для проверки: npm run build.

## Подключение Supabase
1. Создать проект Supabase.
2. В SQL Editor выполнить файл supabase/schema.sql.
3. Добавить VITE_SUPABASE_URL и VITE_SUPABASE_ANON_KEY в .env.local для локального запуска и в Vercel → Project → Settings → Environment Variables для Production, Preview и Development.
4. После этого подключить формы регистрации, заявки волонтёров и партнёров, личный кабинет и административные экраны к созданным таблицам.
5. Первого администратора назначить вручную через SQL-команду в конце supabase/schema.sql.

В браузерном приложении разрешено использовать только публичный ключ Supabase (publishable/anon). service_role и любые секретные ключи нельзя помещать в браузер или переменные с префиксом VITE_.

## Публикация
Репозиторий: https://github.com/siendiso/molniya-digital-platform
Production URL: https://molniya-digital-platform.vercel.app

Vercel должен быть подключён к репозиторию и автоматически собирать ветку main. После каждого изменения проверять, что последний Production Deployment имеет статус Ready.

## Важные ограничения данных
Не публиковать неподтверждённые даты стартов, результаты, рекорды, цены и персональные данные. В архиве SPORT использовать только проверенные сведения и официальные документы. Текущие даты и условия регистрации должны появляться после подтверждения организаторами.
