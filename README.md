# Product Card — тестове завдання

Vue 3 + Vite компонент картки товару за [макетом Figma](https://www.figma.com/design/oUbWOY2GDAL5AbIa7OZ6Nj/Ecommerce--Product-Detail-Page--Community---Copy-?node-id=0-1).

## Запуск

```bash
npm install
npm run dev
```

## Структура

```
src/
├── App.vue
├── components/
│   ├── ProductDetails/
│   │   ├── ProductGallery.vue       # Зображення товару
│   │   └── ProductInfo/
│   │       ├── ProductInfo.vue      # Стан кошика та вибору розміру
│   │       ├── ProductMeta.vue      # Ціна, рейтинг, кількість продажів
│   │       ├── ProductDescription.vue
│   │       └── ProductSizeSelector.vue
│   ├── Kit/Button.vue
│   └── Icons/Star.vue
└── utils/formatters.js              # Форматування ціни, рейтингу, кількості
```

## Коментарі до тестового

### Рішення по макету

- Поле `reviews` у ТЗ відображається як **«Sold»** у макеті — залишив підпис «Sold», але prop назвав `reviews` для відповідності структурі даних.
- Посилання **Delivery T&C** є на десктопі, на мобільній приховане — як у Figma.

### Що можна було б покращити з більшим часом

- **Типізація** — перейти на TypeScript + інтерфейс `Product` для props.
- **Зображення** — `srcset` з кількома розмірами (458w / 916w) для точнішого вибору браузером.
- **Тести** — unit-тести на логіку `addToCart` (таймер, збереження розміру).
- **Стан кнопки** — винести логіку «Add → Added → Add» у composable `useAddToCartFeedback`.

## Оцінка вимог

| Вимога | Статус |
|--------|--------|
| Vue 3 + Composition API | ✅ |
| Вибір одного розміру | ✅ |
| Disabled без розміру | ✅ |
| Added → 1.5 с → Add To Cart | ✅ |
| Розмір не скидається | ✅ |
| Адаптив 320–1920px | ✅ |
| Без UI-фреймворків | ✅ |
| SCSS, production-підхід | ✅ |
