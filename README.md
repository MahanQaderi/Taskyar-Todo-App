<p align="center">
  <a href="#fa">🇮🇷 فارسی</a> | <a href="#en">🇬🇧 English</a>
</p>

<a name="fa"></a>

# تسک‌یار (Todo List) 📝

اپلیکیشن مدیریت کارهای روزانه؛ ساده، سبک، کاملاً فارسی و راست‌چین (RTL)، با قابلیت تغییر تم روشن/تاریک و طراحی کاملاً ریسپانسیو.

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS_v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS v4" />
</p>

---

## فهرست مطالب

- درباره پروژه
- امکانات
- تکنولوژی‌های استفاده‌شده
- ساختار پروژه
- پیش‌نیازها
- نصب و اجرا
- راهنمای استفاده
- مدل داده و ذخیره‌سازی
- تم روشن و تاریک
- طراحی ریسپانسیو
- محدودیت‌های نسخه فعلی
- ایده برای توسعه بعدی
- مشارکت

---

## درباره پروژه

**تسک‌یار** یک اپلیکیشن تک‌صفحه‌ای (SPA) برای مدیریت کارهای روزانه است که کاملاً با **HTML، CSS و جاوااسکریپت خالص** (بدون هیچ فریم‌ورکی مثل React یا Vue) ساخته شده. رابط کاربری آن به‌طور کامل فارسی و راست‌چین (RTL) است و از فونت اختصاصی «ایران‌یکان ایکس» بهره می‌برد.

هدف پروژه ارائه‌ی تجربه‌ای ساده و روان برای افزودن، ویرایش، تکمیل و حذف تسک‌ها همراه با سطح‌بندی اولویت (پایین / متوسط / بالا) است؛ بدون نیاز به هیچ بک‌اند یا پایگاه‌داده‌ای — تمام داده‌ها در `localStorage` مرورگر ذخیره می‌شوند.

---

## امکانات

| قابلیت | توضیح |
| --- | --- |
| ➕ افزودن تسک | ثبت تسک جدید با عنوان، توضیحات و سطح اولویت |
| ✏️ ویرایش تسک | ویرایش درجا (Inline) عنوان، توضیحات و اولویت هر تسک |
| 🗑️ حذف تسک | حذف تسک از لیست با یک کلیک |
| ✅ تکمیل / لغو تکمیل | علامت‌گذاری تسک به‌عنوان انجام‌شده از طریق چک‌باکس |
| 🚦 سطح‌بندی اولویت | سه سطح «پایین (سبز)»، «متوسط (زرد)» و «بالا (قرمز)» با نشانگر رنگی |
| 🌗 تم روشن / تاریک | جابه‌جایی نرم با انیمیشن، به همراه به‌خاطرسپاری انتخاب کاربر |
| 📱 طراحی ریسپانسیو | سایدبار ثابت در دسکتاپ، منوی کشویی همبرگری در موبایل |
| 📅 تاریخ پویا | نمایش خودکار روز و تاریخ امروز به فارسی |
| 🔔 اعلان (Toast) | هشدار شناور هنگام ناقص بودن اطلاعات فرم |
| 🗂️ دسته‌بندی وضعیت | جداسازی بصری تسک‌های «امروز» از تسک‌های «انجام‌شده» |
| 🖼️ حالت خالی | نمایش تصویر و پیام راهنما وقتی هیچ تسکی ثبت نشده |
| 💾 ذخیره‌سازی محلی | تمام داده‌ها در `localStorage` مرورگر باقی می‌مانند (بدون نیاز به سرور) |

---

## تکنولوژی‌های استفاده‌شده

- **HTML5** — ساختار معنایی صفحه با پشتیبانی کامل از راست‌چین (`dir="rtl"`, `lang="fa-IR"`)
- **CSS3** — فونت سفارشی (`@font-face`) و متغیرهای رنگی (CSS Custom Properties) برای یکپارچگی سیستم رنگ
- **JavaScript (Vanilla ES6+)** — بدون هیچ فریم‌ورک یا کتابخانه‌ی جانبی
- **[Tailwind CSS v4](https://tailwindcss.com/)** — از طریق CDN و به‌صورت Just-In-Time در مرورگر (بدون نیاز به مرحله‌ی Build)
- **فونت IRANYekan X** — فونت فارسی، به‌صورت محلی (Self-hosted) در مسیر `assets/fonts`
- **Web Storage API** — `localStorage` برای پایداری داده‌ی تسک‌ها و تنظیم تم
- **Crypto API** — متد `crypto.randomUUID()` برای تولید شناسه‌ی یکتای هر تسک
- **Intl.DateTimeFormat** — برای قالب‌بندی تاریخ فارسی (`fa-IR`)

---

## ساختار پروژه

```
My Project/
├── assets/
│   ├── fonts/
│   │   └── IRANYekanX-Regular.ttf     # فونت فارسی ایران‌یکان
│   └── images/
│       ├── profile.jpg                # آواتار نمایشی کاربر
│       └── todo.png                   # تصویر حالت خالی (وقتی تسکی وجود ندارد)
├── js/
│   ├── add-todo-logic.js              # هسته‌ی اصلی: افزودن / ویرایش / حذف / تکمیل تسک‌ها
│   ├── dark-light-mode.js             # مدیریت و ذخیره‌ی تم روشن/تاریک
│   ├── dynamic-date.js                # نمایش تاریخ امروز به فارسی
│   └── hamburger-menu.js              # باز و بسته شدن منوی کشویی موبایل
├── index.html                         # تنها صفحه‌ی اپلیکیشن (نقطه‌ی ورود)
├── style.css                          # تعریف فونت و متغیرهای رنگی سراسری
├── tailwind.config.js                 # خالی — چون از نسخه‌ی CDN تیلویند ۴ استفاده می‌شود
└── README.md
```

---

## پیش‌نیازها

- یک مرورگر مدرن (Chrome، Edge، Firefox یا Safari، نسخه‌های اخیر) با پشتیبانی از `crypto.randomUUID()` و `Intl.DateTimeFormat`.
- **اتصال اینترنت در بار اول بارگذاری**، چون Tailwind CSS از طریق CDN (`cdn.jsdelivr.net`) لود می‌شود؛ بدون اینترنت، صفحه بدون استایل نمایش داده خواهد شد.
- نیازی به Node.js، npm یا هیچ ابزار Build دیگری نیست.

---

## نصب و اجرا

این پروژه کاملاً **استاتیک** است و هیچ وابستگی یا مرحله‌ی نصبی ندارد.

### روش ۱: اجرای مستقیم (سریع‌ترین راه)
فایل `index.html` را در مرورگر باز کنید (دابل‌کلیک یا Drag & Drop).

### روش ۲: با Live Server در VS Code (پیشنهادی)
1. افزونه‌ی Live Server را نصب کنید.
2. روی `index.html` راست‌کلیک کرده و «Open with Live Server» را بزنید.


## راهنمای استفاده

1. روی دکمه‌ی «افزودن وظیفه جدید» کلیک کنید.
2. عنوان و توضیحات تسک را وارد کنید.
3. روی دکمه‌ی «تگ‌ها» کلیک کرده و یکی از سطوح اولویت (پایین / متوسط / بالا) را انتخاب کنید.
4. با زدن دکمه‌ی «اضافه کردن تسک»، تسک جدید در بخش «تسک‌های امروز» نمایش داده می‌شود.
5. برای تکمیل یک تسک، چک‌باکس کنار آن را بزنید — تسک به بخش «تسک‌های انجام‌شده» منتقل می‌شود.
6. برای ویرایش یا حذف هر تسک، روی آیکون سه‌نقطه‌ی آن کلیک کرده و گزینه‌ی موردنظر را انتخاب کنید.
7. برای تغییر تم، از سوییچ روشن/تاریک در سایدبار (یا منوی موبایل) استفاده کنید.

---

## مدل داده و ذخیره‌سازی

هر تسک به‌صورت یک آبجکت JSON در آرایه‌ی `todos` نگهداری و در `localStorage` ذخیره می‌شود:

```json
{
  "id": "a1b2c3d4-e5f6-...",
  "title": "خرید نان",
  "description": "قبل از ساعت ۶ عصر",
  "isEditing": false,
  "isCompleted": false,
  "priority": "بالا"
}
```

| کلید در localStorage | مقدار |
| --- | --- |
| `tasks` | آرایه‌ی JSON‌شده‌ی تمام تسک‌ها |
| `theme` | `"light"` یا `"dark"` |

> ⚠️ چون داده‌ها فقط در همان مرورگر فعلی ذخیره می‌شوند، پاک‌کردن Cache/LocalStorage باعث از‌بین‌رفتن تمام تسک‌ها می‌شود و هیچ همگام‌سازی‌ای بین دستگاه‌ها یا مرورگرهای مختلف وجود ندارد.

---

## تم روشن و تاریک

- تم انتخابی کاربر در `localStorage` (کلید `theme`) ذخیره می‌شود و در بازدیدهای بعدی حفظ می‌ماند.
- در اولین بازدید (بدون تنظیم قبلی)، تم بر اساس ترجیح سیستم‌عامل کاربر (`prefers-color-scheme`) تعیین می‌شود.
- جابه‌جایی بین تم‌ها با یک نشانگر متحرک (Sliding Indicator) و انیمیشن نرم انجام می‌شود.
- پیاده‌سازی از طریق افزودن/حذف کلاس `dark` روی تگ `<html>` و دستور `@custom-variant dark` تیلویند صورت می‌گیرد.

---

## طراحی ریسپانسیو

| اندازه صفحه | رفتار |
| --- | --- |
| دسکتاپ (`lg` و بالاتر / ≥ ۱۰۲۴px) | سایدبار ثابت و همیشه نمایان در سمت راست |
| موبایل و تبلت (کمتر از `lg`) | هدر جمع‌وجور به‌همراه منوی کشویی (Drawer) همبرگری |

منوی موبایل امکانات زیر را نیز پشتیبانی می‌کند: بسته‌شدن با کلید `Esc`، کلیک روی پس‌زمینه، بسته‌شدن خودکار هنگام رسیدن به اندازه‌ی دسکتاپ، و مدیریت فوکوس برای دسترسی‌پذیری (Accessibility) بهتر.

---

## محدودیت‌های نسخه فعلی

- تمام لینک‌های نوار کناری («تسک‌ها»، «تقویم»، «گزارشات»، «تنظیمات»، «پشتیبانی»، «پروفایل»، «خروج») به `href="#"` اشاره می‌کنند و فعلاً بدون عملکرد واقعی هستند؛ فقط ظاهر «خانه» به‌صورت پیش‌فرض فعال نمایش داده می‌شود.
- نام کاربر («سلام، ماهان») و عکس پروفایل به‌صورت ثابت (Hardcoded) در `index.html` قرار دارند و از یک پروفایل واقعی خوانده نمی‌شوند.
- تسک‌ها فیلد تاریخ ندارند؛ عنوان «تسک‌های امروز» صرفاً نمایشی است و فیلتر واقعی بر اساس تاریخ انجام نمی‌شود.
- بدون بک‌اند/پایگاه‌داده، امکان استفاده‌ی چندکاربره یا همگام‌سازی ابری وجود ندارد.
- فایل `tailwind.config.js` در پروژه وجود دارد اما خالی و بلااستفاده است (باقی‌مانده از راه‌اندازی اولیه؛ تیلویند از طریق CDN و بدون فایل کانفیگ کار می‌کند).

---

## ایده برای توسعه بعدی

- [ ] افزودن بک‌اند و پایگاه‌داده برای ذخیره‌سازی ابری و چندکاربره
- [ ] فعال‌سازی صفحات تقویم، گزارشات، تنظیمات و پروفایل
- [ ] امکان جست‌وجو و فیلتر تسک‌ها (بر اساس عنوان، تاریخ یا اولویت)
- [ ] افزودن دسته‌بندی (Category/Tag) برای تسک‌ها
- [ ] قابلیت Drag & Drop برای تغییر ترتیب تسک‌ها
- [ ] احراز هویت واقعی کاربر (Authentication)

---

## مشارکت

مشارکت شما باعث خوشحالی است:

1. پروژه را Fork کنید.
2. یک Branch جدید بسازید: `git checkout -b feature/AmazingFeature`
3. تغییرات را Commit کنید: `git commit -m 'Add: امکان جدید'`
4. Branch را Push کنید: `git push origin feature/AmazingFeature`
5. یک Pull Request باز کنید.

---

## License

This project is licensed under the MIT License — see the [LICENSE](./LICENSE) file for details.

---

<p align="center">ساخته‌شده با ❤️ برای مدیریت بهتر کارهای روزانه</p>

---
---

<a name="en"></a>

<div dir="ltr">

# TaskYar (تسک‌یار) — Todo List App 📝

A daily task management app; simple, lightweight, fully Persian and right-to-left (RTL), with light/dark theme switching and a fully responsive design.

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS_v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS v4" />
  <img src="https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge" alt="MIT License" />
</p>

## Table of Contents

- About the Project
- Features
- Tech Stack
- Project Structure
- Prerequisites
- Installation & Usage
- How to Use
- Data Model & Storage
- Light/Dark Theme
- Responsive Design
- Current Limitations
- Roadmap
- Contributing
- License

## About the Project

**TaskYar** is a single-page application (SPA) for daily task management, built entirely with **vanilla HTML, CSS, and JavaScript** (no frameworks like React or Vue). The UI is fully Persian and right-to-left (RTL), using the custom "IRANYekan X" font.

The goal is to provide a simple, smooth experience for adding, editing, completing, and deleting tasks with priority levels (low / medium / high) — with no backend or database required. All data is persisted in the browser's `localStorage`.

## Features

| Feature | Description |
| --- | --- |
| ➕ Add Task | Create a new task with a title, description, and priority level |
| ✏️ Edit Task | Inline editing of a task's title, description, and priority |
| 🗑️ Delete Task | Remove a task from the list with one click |
| ✅ Complete / Undo | Mark a task as done via checkbox |
| 🚦 Priority Levels | Three levels — low (green), medium (yellow), high (red) — with color indicators |
| 🌗 Light / Dark Theme | Smooth animated toggle, with the user's preference remembered |
| 📱 Responsive Design | Fixed sidebar on desktop, hamburger drawer menu on mobile |
| 📅 Dynamic Date | Automatically displays today's date in Persian |
| 🔔 Toast Notification | Floating alert when form data is incomplete |
| 🗂️ Status Grouping | Visually separates "Today's Tasks" from "Completed Tasks" |
| 🖼️ Empty State | Shows a helpful image and message when no tasks exist |
| 💾 Local Storage | All data persists in the browser's `localStorage` (no server needed) |

## Tech Stack

- **HTML5** — Semantic page structure with full RTL support (`dir="rtl"`, `lang="fa-IR"`)
- **CSS3** — Custom `@font-face` and CSS Custom Properties for a consistent color system
- **JavaScript (Vanilla ES6+)** — No frameworks or third-party libraries
- **[Tailwind CSS v4](https://tailwindcss.com/)** — Via CDN, running Just-In-Time in the browser (no build step)
- **IRANYekan X Font** — Self-hosted Persian font under `assets/fonts`
- **Web Storage API** — `localStorage` for persisting tasks and theme settings
- **Crypto API** — `crypto.randomUUID()` for generating unique task IDs
- **Intl.DateTimeFormat** — For formatting Persian dates (`fa-IR`)

## Project Structure

```
My Project/
├── assets/
│   ├── fonts/
│   │   └── IRANYekanX-Regular.ttf     # Persian IRANYekan font
│   └── images/
│       ├── profile.jpg                # Sample user avatar
│       └── todo.png                   # Empty-state illustration
├── js/
│   ├── add-todo-logic.js              # Core logic: add / edit / delete / complete tasks
│   ├── dark-light-mode.js             # Light/dark theme management & persistence
│   ├── dynamic-date.js                # Displays today's date in Persian
│   └── hamburger-menu.js              # Mobile drawer menu open/close
├── index.html                         # The app's single entry point
├── style.css                          # Font definitions and global color variables
├── tailwind.config.js                 # Empty — Tailwind v4 CDN needs no config file
└── README.md
```

## Prerequisites

- A modern browser (recent Chrome, Edge, Firefox, or Safari) supporting `crypto.randomUUID()` and `Intl.DateTimeFormat`.
- **Internet connection on first load**, since Tailwind CSS is loaded via CDN (`cdn.jsdelivr.net`); without it, the page will render unstyled.
- No Node.js, npm, or build tools required.

## Installation & Usage

This project is fully **static** with no dependencies or install steps.

### Option 1: Open directly (fastest)
Open `index.html` in your browser (double-click or drag & drop).

### Option 2: Live Server in VS Code (recommended)
1. Install the Live Server extension.
2. Right-click `index.html` and select "Open with Live Server".

## How to Use

1. Click the "Add New Task" button.
2. Enter the task title and description.
3. Click the "Tags" button and select a priority level (low / medium / high).
4. Click "Add Task" — the new task appears under "Today's Tasks".
5. Check the checkbox next to a task to mark it complete — it moves to "Completed Tasks".
6. Click the three-dot icon on any task to edit or delete it.
7. Use the light/dark switch in the sidebar (or mobile menu) to change the theme.

## Data Model & Storage

Each task is stored as a JSON object in the `todos` array, persisted in `localStorage`:

```json
{
  "id": "a1b2c3d4-e5f6-...",
  "title": "Buy bread",
  "description": "Before 6 PM",
  "isEditing": false,
  "isCompleted": false,
  "priority": "high"
}
```

| localStorage key | Value |
| --- | --- |
| `tasks` | JSON-stringified array of all tasks |
| `theme` | `"light"` or `"dark"` |

> ⚠️ Since data is stored only in the current browser, clearing the cache/localStorage will delete all tasks, and there is no sync across devices or browsers.

## Light/Dark Theme

- The user's chosen theme is saved in `localStorage` (key `theme`) and persists across visits.
- On first visit (no prior setting), the theme is determined by the OS preference (`prefers-color-scheme`).
- Theme switching uses a sliding indicator with a smooth animation.
- Implemented by toggling the `dark` class on the `<html>` tag along with Tailwind's `@custom-variant dark` directive.

## Responsive Design

| Screen size | Behavior |
| --- | --- |
| Desktop (`lg` and up / ≥ 1024px) | Fixed, always-visible sidebar on the right |
| Mobile & tablet (below `lg`) | Compact header with a hamburger drawer menu |

The mobile menu also supports: closing with the `Esc` key, closing on backdrop click, auto-closing when resized to desktop width, and focus management for better accessibility.

## Current Limitations

- All sidebar links ("Tasks", "Calendar", "Reports", "Settings", "Support", "Profile", "Logout") point to `href="#"` and are currently non-functional; only "Home" is shown as active by default.
- The username ("Hi, Mahan") and profile picture are hardcoded in `index.html` rather than read from a real profile.
- Tasks have no date field; the "Today's Tasks" heading is purely cosmetic and doesn't filter by actual date.
- No backend/database, so no multi-user support or cloud sync.
- `tailwind.config.js` exists but is empty and unused (leftover from initial setup; Tailwind runs via CDN with no config file needed).

## Roadmap

- [ ] Add a backend and database for cloud storage and multi-user support
- [ ] Implement the Calendar, Reports, Settings, and Profile pages
- [ ] Add search and filter for tasks (by title, date, or priority)
- [ ] Add categories/tags for tasks
- [ ] Drag & drop task reordering
- [ ] Real user authentication

## Contributing

Contributions are welcome:

1. Fork the project.
2. Create a new branch: `git checkout -b feature/AmazingFeature`
3. Commit your changes: `git commit -m 'Add: some amazing feature'`
4. Push the branch: `git push origin feature/AmazingFeature`
5. Open a Pull Request.

## License

This project is licensed under the MIT License — see the [LICENSE](./LICENSE) file for details.

---

<p align="center">Made with ❤️ for better daily task management</p>

<p align="center"><a href="#fa">⬆ بازگشت به بالا / Back to top</a></p>

</div>