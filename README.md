# ГРенимаер - Официальный сайт бренда

Современный сайт-магазин для бренда одежды и сумок ГРенимаер.

## 🚀 Деплой на GitHub Pages

Сайт автоматически деплоится на GitHub Pages при каждом push в ветку `main`.

### Инструкция по первому деплою:

1. **Создайте репозиторий на GitHub** с названием `Adabagsbrandwebsite`

2. **Включите GitHub Pages в настройках репозитория:**
   - Откройте Settings → Pages
   - В разделе "Source" выберите "GitHub Actions"
   - Сохраните изменения

3. **Загрузите код в репозиторий:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/ВАШ_USERNAME/Adabagsbrandwebsite.git
   git push -u origin main
   ```

4. **Подождите завершения деплоя:**
   - Перейдите в раздел "Actions" в вашем репозитории
   - Дождитесь завершения workflow "Deploy to GitHub Pages"
   - Сайт будет доступен по адресу: `https://ВАШ_USERNAME.github.io/Adabagsbrandwebsite/`

## 🛠️ Разработка

### Установка зависимостей
```bash
pnpm install
```

### Запуск в режиме разработки
```bash
pnpm dev
```

### Сборка для продакшена
```bash
pnpm build
```

### Предпросмотр сборки
```bash
pnpm preview
```

## 📦 Технологии

- React 18
- React Router 7 (Hash Router для GitHub Pages)
- Tailwind CSS 4
- Vite 6
- TypeScript
- Lucide Icons

## 🎨 Особенности

- Полностью адаптивный дизайн
- Интернет-магазин с корзиной покупок
- Детальные страницы товаров
- Плавная навигация между секциями
- Современный черно-красно-зеленый дизайн
- Оптимизированные изображения товаров

## 📝 Структура проекта

```
src/
├── app/
│   ├── components/     # React компоненты
│   ├── context/        # React Context (корзина)
│   ├── data/          # Данные товаров и изображений
│   ├── pages/         # Страницы приложения
│   ├── routes.tsx     # Настройка маршрутов
│   └── App.tsx        # Главный компонент
├── imports/           # Изображения товаров
└── styles/           # Глобальные стили
```

## 🔧 Настройка

Если вы хотите изменить название репозитория, обновите значение `base` в файле `vite.config.ts`:

```ts
export default defineConfig({
  base: '/ВАШ_НОВЫЙ_РЕПОЗИТОРИЙ/',
  // ...
})
```
