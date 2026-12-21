# demo_2027_nodejs

Учебный каталог магазина «Чудо-обувь». Клиент на Vite строит карточки товаров из фикстуры
`client/__fixtures__/products.js` (31 позиция): производитель, название, категория, состав и цена. Карточки с остатком
3 единицы и меньше подсвечиваются. Сервер на Fastify раздаёт статику из `server/public` на порту 3000.

## Запуск

Нужен Node.js 20.19 или 22.12 и новее (требование Vite 8).

```sh
cd client && npm install && cd ..
cd server && npm install && cd ..
make dev     # клиент, Vite покажет адрес в консоли
make server  # сервер, http://localhost:3000
```

## Структура

- `client/index.html`, `client/src/main.js` — страница и отрисовка списка
- `client/src/dom-builders/buildTableItem.js` — разметка одной карточки
- `client/__fixtures__/products.js` — тестовые данные
- `server/server.js` — Fastify со статикой
