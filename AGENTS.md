# english-for-bme/ — انگلیسی برای مهندسی پزشکی

Base Path: `/courses/english-for-bme/` — مرکز: `shahed`

## محتوا

- `course.json` مرجع متادیتا و ترتیب جلسات است؛ ترتیب نمایش از همین فایل می‌آید.
- هر Lesson: `id` پایدار، `title` (fa/en)، `file`، `format` (`markdown` | `html`) و برای HTML مقدار `htmlMode`.
- هر سه نوع جلسه در Layout مشترک نمایش داده می‌شوند؛ iframe پیش‌فرض نیست؛ `v-html` راه اجرای Script نیست.

## کارت جلسه (پروتوتایپ)

- `course.json` → `lessons[]`: `id` پایدار، `title` دوزبانه، `file` با قاعدهٔ `lessons/*.md`، `format: "markdown"` و `summary` دوزبانهٔ اختیاری (توضیح کارت).
- صفحهٔ پروتوتایپ جلسه‌ها را کارت شماره‌دار flat-paper دقیقاً طبق نمونهٔ `session-card-flat.html` و راهنمای استایل §۵ نشان می‌دهد: برگ `.card` با radius 15px و min-height 240px، بافت نویز، خط تأکید 3px، نوار 40px در بالا-راست با دو فیلت مقعر، سایهٔ curl و hover؛ لیست خالی همان empty state را نگه می‌دارد.
- فقط شمارهٔ جلسه (ارقام فارسی) داخل نوار دیده می‌شود؛ واژهٔ «جلسه» فقط در `aria-label` است.
- کارت جلسه با `file` یک لینک است و به صفحهٔ ساخته‌شدهٔ همان جلسه (`lessons/*.html`) می‌رود؛ بدون `file` کارت بدون لینک می‌ماند.
- Accent کارت جلسه فقط از متغیر محلی `--session-accent` در `assets/course.css` همین مخزن می‌آید؛ هر دوره رنگ خودش را ست می‌کند و از `centers.json` استنتاج یا کپی نمی‌شود.
- فیلد اختیاری `tags[]` در `course.json` برچسب‌های pill کارت دوره در پورتال را می‌سازد؛ محتوای قابل ویرایش است و در جستجو هم شرکت می‌کند.
- سیاست دادهٔ نمونه: جلسهٔ نمونه در این مخزن نیست؛ اگر اضافه شود باید در خود فایل به‌وضوح «نمونه» علامت‌گذاری شود و محتوای واقعی تلقی نشود.

## CSS و JavaScript

- CSS جلسه Scoped یا Namespace‌شده؛ Selector سراسری بدون استثنای مستند ممنوع.
- JS جلسه فقط `mount(root, context)` و `unmount(root, context)`؛ آزادسازی Listener، Timer و Observer.
- دسترسی DOM محدود به Root همان Lesson؛ وابستگی ضروری محلی و Bundle‌شدنی.

## نمایش

- سازگار با Display Controls: `--ui-scale` روی `font-size` ریشه، اندازه‌ها `rem`/`clamp()`، بدون اندازه ثابت پیکسلی برای متن و کانتینر؛ `user-scalable=no` ممنوع.
- ZIP آفلاین مستقل؛ بدون وابستگی به Portal یا شبکه.
- استایل طبق راهنمای طراحی Teaching Portal در Workspace.

## ممنوع

- بازنویسی یا حذف محتوای آموزشی بدون درخواست کاربر.
- Hardcode نام یا ID مرکز.

## وضعیت

Build فعال است: ۱۲ جلسه در `course.json` ثبت شده‌اند؛ ده واحد Markdown (LTR با `pageClass: en-lesson`)، یک واحد نگارش آکادمیک (RTL) و یک جلسهٔ HTML فلش‌کارت (`format: "html"`، `htmlMode: "fragment"`). `npm run check:html` و `npm run build` سبز هستند.

## فلش‌کارت و دادهٔ واژگان

- `scripts/build-vocab.mjs` جدول «New Vocabulary» جلسه‌های ۰۱ تا ۱۰ را می‌خواند و `src/lessons/12-vocabulary-flashcards.data.json` را می‌سازد؛ پیش از `dev`/`build` خودکار اجرا می‌شود. فایل‌های جداگانهٔ `vocabs/*.md` منبع نیستند.
- Plugin `lesson-mount-wrapper` در `.vitepress/config.mts` فایل `<id>.data.json` مجاور اسکریپت جلسه را به‌صورت ثابت `VOCAB` تزریق می‌کند؛ جلسه هیچ `fetch` یا وابستگی شبکه‌ای ندارد.
- Fragment در `docs/lessons/html/12-vocabulary-flashcards.html` و اسکریپت در `src/lessons/12-vocabulary-flashcards.js` است؛ CSS آن در `.vitepress/theme/styles/flashcards.css` و محدود به `.l-vocab-cards`.

## Prototype صفحه دوره

`index.html` + `assets/` یک صفحهٔ فرود موقت (بدون Build) برای تست محلی مسیر `/courses/<id>/` است؛ داده از `course.json` خوانده می‌شود. در Stage 2 با خروجی Build جایگزین می‌شود.
