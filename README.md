# Umami — меню японского ресторана

**Автор** — Рашымбеков Нурислам Канатбекович  
**Группа** — ПвКс24-9  
**Тема** — доставка еды / ресторан  
**Код** — [GitHub](https://github.com/NurislamRashymbekov/umami-menu)

## Запуск в VS Code

Откройте папку с файлом `package.json`. В терминале выполните команды по очереди.

```bash
npm install
npm run dev
```

Откройте локальный адрес из терминала. Проект проверен на Node.js 24.
Команда `npm run build` запускает проверку TypeScript и сборку Vite в папку `dist`.
Команда `npm run preview` открывает собранный проект локально.

## Страницы

| Адрес | Что можно сделать |
| --- | --- |
| `/` | Найти блюдо по названию или составу, выбрать категорию, добавить порцию |
| `/item/:id` | Посмотреть фото, состав, вес и цену блюда |
| `/cart` | Изменить количество порций и узнать сумму с доставкой |
| `/delivery` | Посмотреть условия доставки по Бишкеку |
| `/register` | Создать тестовый аккаунт |
| `/login` | Войти с e-mail и паролем |
| `/dashboard` | Увидеть имя, e-mail и свою корзину, выйти из аккаунта |
| `*` | Вернуться на главную со страницы 404 |

## Как устроен проект

- Vite, React и TypeScript. Маршруты находятся в `src/App.tsx`, типы — в `src/types.ts`.
- В `src/data/products.ts` хранится массив блюд. В `Home.tsx` метод `filter` выбирает блюда, а `map` создаёт для каждого компонент `Card` с уникальным ключом `id`.
- В корзине одна запись соответствует одной порции. Метод `reduce` суммирует цены. При сумме от 1 000 сом доставка бесплатна, иначе она стоит 100 сом.
- При входе блюда гостя добавляются к корзине пользователя. После выхода корзина аккаунта сохраняется в этом браузере.
- Стили написаны на Tailwind CSS. В `src/styles/hero.scss` используются переменные, вложенные селекторы и миксин для позиционирования фотографии.
- Файл `vercel.json` направляет прямые запросы к страницам в `index.html`, где маршрут выбирает React Router.

## Как проверить

1. Откройте `/dashboard` без авторизации. Откроется форма входа.
2. Найдите «лосось» и добавьте блюдо. Зарегистрируйтесь с вымышленными данными и паролем длиной от 6 символов.
3. Попробуйте неверный пароль, затем войдите с правильным. В кабинете появятся имя и выбранное блюдо.
4. Измените число порций, переключите тему и обновите страницу. Корзина и тема сохранятся.
5. Нажмите «Выйти» и снова откройте `/dashboard`.

Это учебная имитация. Данные хранятся только в localStorage текущего браузера. Пароли в этом примере записываются открытым текстом. Используйте только тестовые данные. Реальных платежей и отправки заказов нет.

## Фотографии

Фотографии с Unsplash сохранены в `public/images` в формате WebP.

- [Tamas Pap](https://unsplash.com/photos/zali_zGDWo8) — nigiri.webp
- [Vinicius Benedit](https://unsplash.com/photos/-1GEAA8q3wk) — roll.webp
- [Huyen Bui](https://unsplash.com/photos/NHEL1M1Cv-A) — ramen.webp
- [Andreas Rasmussen](https://unsplash.com/photos/ZwzZ5F_pIBU) — poke.webp
- [Lindsay Moe](https://unsplash.com/photos/UP5jWpuIvZI) — wok.webp
- [Mikey Frost](https://unsplash.com/photos/klTf2RN37Ts) — gyoza.webp
- [Mahmoud Fawzy](https://unsplash.com/photos/n1DePkKznLY) — maki.webp
- [Viktor Ritsvall](https://unsplash.com/photos/dkMNiNrvYiA) — spicy.webp
- [David Foodphototasty](https://unsplash.com/photos/Sekm9_nC2BM) — salmon.webp
- [Lindsay Moe](https://unsplash.com/photos/XEuxw1e97d8) — veggies.webp
- [Zoshua Colah](https://unsplash.com/photos/tS8Mf38fH9w) — shrimp.webp
- [Mae Mu](https://unsplash.com/photos/kbch-i63YTg) — tea.webp
- [Svitlana](https://unsplash.com/photos/hclUIrSWwFE) — lemon.webp
