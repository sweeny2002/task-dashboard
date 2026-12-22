# معماری فنی پیشنهادی

## مرحله‌بندی
### مرحله صفر: اعتبارسنجی و وب معرفی
صفحه معرفی فارسی/RTL، ثبت سرنخ با رضایت، سنجش تقاضا و ارائه دستی خدمات اولیه. صفحه فعلی فقط معرفی است؛ فرم یا پنل عملیاتی هنوز وجود ندارد.

### MVP قابل فروش
Backend و DB واقعی، حساب و پروفایل شرکت، دریافت داده مجاز، جست‌وجو و هشدار، بارگذاری سند، استخراج ساختاریافته، گزارش قابل ارجاع، CRM کارشناسی و ثبت مصرف/اشتراک.

### توسعه
موتور اقتصاد فرصت، شبکه تأمین‌کنندگان، رادار تقاضا، کانال‌های تلگرام و ایتا، اپلیکیشن و API سازمانی.

## ساختار پیشنهادی
- Frontend: React/Next.js (در صورت نیاز SEO و صفحات سروررندر)
- Backend: ASP.NET Core یا Django؛ انتخاب نهایی پس از بررسی تیم و هاست
- Database: PostgreSQL
- Search: PostgreSQL FTS در MVP؛ OpenSearch پس از اثبات نیاز
- Cache/Jobs: Redis و صف کار
- File storage: فضای S3-compatible با رمزنگاری و کنترل دسترسی
- AI: Python service مستقل پشت AI Gateway
- RAG: pipeline پردازش، OCR، chunking، metadata، retrieval و citation
- Observability: logs، metrics، tracing و audit trail

## ماژول‌های دامنه
Identity/Tenant، Company Profile، Source Connectors، Opportunity، Search/Alert، Documents، Analysis، Knowledge، CRM، Billing، Notifications، Admin.

## داده و اتصال منابع
هر رکورد فرصت باید source، source_id، fetched_at، last_verified_at، version، status و provenance داشته باشد. اتصال به ستاد و سایر منابع تنها با مسیر رسمی/مجاز و پس از بررسی شرایط استفاده و حقوق بازنشر انجام شود. وجود API عمومی نباید فرض شود.

## امنیت
- tenant_id اجباری و کنترل‌شده سمت سرور
- RBAC و least privilege
- رمزنگاری انتقال و ذخیره
- secrets فقط در secret manager/environment امن
- audit log برای دسترسی و تغییرات حساس
- فایل‌ها در sandbox و اسکن بدافزار
- rate limit و کنترل هزینه مدل
- عدم دسترسی مستقیم LLM به SQL یا ابزارهای حساس
- جداسازی داده مشتری از دانش عمومی RAG
- پشتیبان‌گیری و آزمون بازیابی

## کنترل کیفیت AI
ارزیابی استخراج شروط، تضامین و مهلت‌ها با مجموعه اسناد برچسب‌خورده؛ ارجاع اجباری؛ نمایش عدم قطعیت؛ مسیر ارجاع به کارشناس؛ ثبت feedback و پایش drift.

## تصمیم‌های باز
انتخاب Backend، مدل احراز هویت، ارائه‌دهنده پرداخت، مسیر قانونی داده ستاد، OCR و مدل زبانی باید با نمونه فنی و بررسی هزینه/مجوز قطعی شوند.
