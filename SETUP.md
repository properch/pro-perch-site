# Pro_Perch — інструкція запуску

Сайт статичний (HTML + CSS + JS), тому безкоштовно працює на **GitHub Pages**.
База даних, вхід і сховище фото — **Supabase** (безкоштовний план).

---

## 1. Supabase (5 хвилин)

1. Зайди на https://supabase.com → **Start your project** → увійди через GitHub або email.
2. **New project**: назва `properch`, придумай і збережи пароль бази, регіон — найближчий (Frankfurt), план **Free**. Зачекай 1–2 хв.
3. Зліва **SQL Editor** → **New query** → встав увесь вміст файлу `supabase/schema.sql` → **Run**. Має з'явитися «Success».
4. Зліва **Authentication → Providers → Email**: має бути увімкнено, а **Confirm email — ON** (це важливо, див. «Безпека»).
5. **Authentication → URL Configuration**:
   - **Site URL** = адреса сайту на GitHub Pages (див. розділ 2), напр. `https://твійнік.github.io/properch/`
   - **Redirect URLs** — додай там само цю адресу.
6. **Project Settings → API** (або **API Keys**): скопіюй
   - **Project URL** (`https://xxxx.supabase.co`)
   - **anon / publishable key**
   і надішли мені — або встав у `js/config.js`.
   ⚠️ Ключ **service_role / secret** нікому не показуй і нікуди не вставляй.
7. Відкрий свій сайт → **Вхід → Реєстрація** з `properchmail@gmail.com` → підтверди лист на пошті → зайди ще раз. Кнопка «Вхід» стане **«Керування»** — ти адмін.

> Безкоштовні проєкти Supabase «засинають» після ~7 днів без активності. Це лише пауза: у Dashboard натискаєш **Restore project**, дані не губляться.

---

## 2. GitHub Pages

**Через браузер (найпростіше):**

1. Зайди на https://github.com → зареєструйся / увійди.
2. Правий верхній кут **+ → New repository**.
   - Repository name: `properch` (будь-яка латиниця)
   - Public (для безкоштовних Pages репозиторій має бути публічним)
   - Create repository
3. На сторінці нового репозиторію натисни **uploading an existing file**.
4. Розпакуй архів `properch.zip` і **перетягни ВСІ файли та папки** (не сам zip!) у вікно: `index.html`, `water.html`, `css`, `js`, `supabase`, `tools`, `sitemap.xml`, `robots.txt`, `.nojekyll`. Внизу — **Commit changes**.
5. **Settings → Pages**: *Source* = **Deploy from a branch**, *Branch* = **main**, папка **/ (root)** → **Save**.
6. За 1–2 хвилини зверху з'явиться адреса: `https://твійнік.github.io/properch/`. Це і є сайт.

**Оновлення сайту:** у репозиторії відкрий файл → олівець (Edit) → Commit, або знову **Add file → Upload files** (файли з тією ж назвою замінюються).

**Після першого запуску** замін адресу в sitemap:
`node tools/make-sitemap.js https://твійнік.github.io/properch`
(або вручну заміни `USERNAME` і `REPO` у `sitemap.xml` та `robots.txt`). Потім у Google Search Console додай сайт і вкажи `sitemap.xml`.

---

## 3. Як додавати контент

- **Назви водойм, ділянки, дні, координати, приманки** — у файлі `js/data.js` (структуру і фото надішлеш — я заповню).
- **Новини, фото в галерею / на сторінку водойми / у день** — прямо на сайті: *Керування* → блоки News та «Додати матеріали».
- **Ролі** — *Керування → Ролі користувачів*: введи email і роль (`editor` може додавати новини й фото, `admin` ще й видає ролі).

---

## Безпека — як це влаштовано (чесно)

На GitHub Pages **усе, що лежить на сайті, видно будь-кому** (F12 / «переглянути код»). Тому:

- Ключ Supabase **anon/publishable** — публічний *за задумом*. Сховати його в статичному сайті неможливо (будь-яка «обфускація» ламається за хвилини). Це нормально.
- Реальний захист — **Row Level Security** у `schema.sql`: з цим ключем будь-хто може лише *читати* новини й фото. Писати, видаляти, видавати ролі може тільки користувач з роллю admin/editor, і це перевіряє **сервер**, а не сторінка. Кнопку «Керування» можна «підробити» в браузері — але без ролі база все одно відмовить.
- Роль admin для `properchmail@gmail.com` видається лише **після підтвердження пошти** — тому «Confirm email» має бути **ON**.
- Ключ `service_role` — ніколи в коді сайту.
- Завантаження фото обмежено: тільки jpg/png/webp, до 8 МБ, лише для admin/editor.
- У сторінках увімкнено Content-Security-Policy (дозволені тільки потрібні CDN і твій Supabase), весь текст з бази екранується (захист від XSS).
- Додатково: у Supabase **Authentication → Rate Limits** залиш стандартні ліміти; пароль адміна — довгий і унікальний (краще з менеджера паролів).
