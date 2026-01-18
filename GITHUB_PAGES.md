# Деплой на GitHub Pages

## GitHub Pages для приватних репозиторіїв

**Важливо:** GitHub Pages для приватних репозиторіїв доступний тільки з GitHub Pro, Team або Enterprise планом (платно).

### Варіанти:

---

## Варіант 1: Зробити репозиторій публічним (безкоштовно)

Якщо можете зробити репозиторій публічним:

1. Створіть репозиторій як **Public**
2. Завантажте код через git
3. Налаштуйте GitHub Pages:
   - Settings → Pages
   - Source: `main` branch, folder: `/ (root)`
   - Save

Сайт буде доступний за адресою:
```
https://YOUR_USERNAME.github.io/REPO_NAME/
```

---

## Варіант 2: GitHub Pages + приватний репозиторій (платно)

Якщо у вас є GitHub Pro/Team:

1. Створіть **Private** репозиторій
2. Завантажте код
3. Settings → Pages
4. Source: `main` branch
5. Site visibility: **Public** (сайт публічний, але код приватний)

---

## Варіант 3: GitHub Pages без деплою (тільки код)

Якщо хочете тільки зберігати код приватно на GitHub:

1. Створіть **Private** репозиторій
2. Завантажте код:
   ```bash
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git
   git push -u origin main
   ```

Код буде приватним, але для публічного сайту потрібен окремий хостинг (Vercel/Netlify).

---

## Рекомендація

Для приватного репозиторію + публічний сайт найкраще:
- **GitHub** (приватний) - для коду
- **Vercel/Netlify** - для публічного сайту (безкоштовно)

Це дозволяє тримати код приватним і мати публічний сайт.
