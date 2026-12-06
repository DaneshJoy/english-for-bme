# english-for-bme — زبان تخصصی مهندسی پزشکی

دورهٔ VitePress با ۱۲ جلسه: ده واحد خواندن و واژگان تخصصی مهندسی پزشکی، یک واحد نگارش آکادمیک، و یک جلسهٔ HTML فلش‌کارت. دادهٔ فلش‌کارت‌ها پیش از Build از جدول «New Vocabulary» همان ده واحد ساخته می‌شود.

## اجرا

از داخل همین مخزن:

```bash
npm install
npm run build      # vocab + check:html + vitepress build
npm run preview    # http://127.0.0.1:4173/courses/english-for-bme/
```

برای توسعه:

```bash
npm run dev
```

`npm run vocab` فقط دادهٔ فلش‌کارت (`src/lessons/12-vocabulary-flashcards.data.json`) را از جلسه‌های ۰۱ تا ۱۰ بازتولید می‌کند و به‌صورت خودکار قبل از `dev` و `build` اجرا می‌شود.

صفحهٔ فرود موقت (`index.html` + `assets/`) هنوز در ریشهٔ مخزن است و با `python3 workspace-tools/serve.py` از ریشهٔ Workspace سرو می‌شود؛ جایگزین خروجی Build نیست.
