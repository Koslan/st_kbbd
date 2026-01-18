# Інструкція по деплою SprintBA

## Варіант 1: GitHub (приватний репозиторій + Vercel)

### 1. Створіть приватний репозиторій на GitHub

1. Перейдіть на https://github.com/new
2. Назва: `sprintba-demo` (або будь-яка інша)
3. Оберіть **Private** (приватний)
4. **Не додавайте** README, .gitignore, license
5. Натисніть **Create repository**

### 2. Підключіть локальний репозиторій

В терміналі виконайте:

```bash
# Переконайтеся, що ви в папці проекту
git add .
git commit -m "Initial commit: SprintBA demo"

# Додайте remote (замініть YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/sprintba-demo.git
git branch -M main
git push -u origin main
```

### 3. Деплой на Vercel

**Vercel - найпростіший спосіб (рекомендовано):**

1. Перейдіть на https://vercel.com
2. Увійдіть через GitHub (Sign in with GitHub)
3. Натисніть **Add New Project**
4. Оберіть ваш репозиторій `sprintba-demo`
5. Vercel автоматично визначить налаштування:
   - Framework Preset: **Other**
   - Root Directory: `./` (залиште як є)
6. Натисніть **Deploy**

Через 1-2 хвилини ваш сайт буде доступний за адресою:
```
https://sprintba-demo-xxxxx.vercel.app
```

Або ви зможете налаштувати кастомний домен.

---

## Варіант 2: Netlify

### Альтернативний варіант деплою:

1. Перейдіть на https://www.netlify.com
2. Увійдіть через GitHub
3. Натисніть **Add new site** → **Import an existing project**
4. Оберіть ваш GitHub репозиторій
5. Налаштування:
   - Build command: залиште порожнім (статичний сайт)
   - Publish directory: `/` (root)
6. Натисніть **Deploy site**

Сайт буде доступний за адресою:
```
https://sprintba-demo-xxxxx.netlify.app
```

---

## Важливо для приватних репозиторіїв:

- Vercel та Netlify можуть деплоїти приватні репозиторії (безкоштовно)
- Ваш код залишається приватним
- Сайт буде публічним, але код - ні
- Можна налаштувати кастомний домен (платно або безкоштовно для Vercel)

---

## Оновлення сайту:

Після змін у коді просто виконайте:
```bash
git add .
git commit -m "Update"
git push
```

Vercel/Netlify автоматично передеплоїть сайт!
