# english-for-bme — زبان تخصصی مهندسی پزشکی

صفحهٔ فرود پروتوتایپ دوره (کارت‌های flat-paper) با مرکز `shahed`. هنوز Build ندارد و جلسه‌ای در `course.json` ثبت نشده است، بنابراین حالت خالی نمایش داده می‌شود.

## اجرا

از ریشهٔ Workspace:

```bash
python3 workspace-tools/serve.py
```

سپس `http://127.0.0.1:8000/courses/english-for-bme/`.

`index.html` را با `file://` باز نکنید؛ `course.json` با `fetch` خوانده می‌شود و به سرور نیاز دارد.
