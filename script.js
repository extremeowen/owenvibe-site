/* ============================================================
   extremeowen — логіка сторінки
   1. CONFIG (що змінювати)   2. Тексти UA/EN   3. Тема
   4. Мова   5. Посилання і копіювання   6. Аватар   7. Анімації
   ============================================================ */

/* ------------------------------------------- 1. CONFIG ---------- */
const CONFIG = {
  name: "extremeowen",

  // фото профілю: поклади файл avatar.jpg у цю ж папку (або вкажи інший шлях).
  // якщо файлу немає — показується градієнтна літера "e"
  avatar: "avatar.jpg",

  // пошта: кнопка Email з'явиться тільки якщо тут щось вписано
  email: "",

  links: {
    github:   "https://github.com/extremeowen",   // або просто "extremeowen"
    telegram: "https://t.me/extremeowen",         // або "@extremeowen"
    discord:  "extremeowen_"                      // нік: кнопка копіює його
  },

  phrases: {
    uk: ["vibe coding", "спочатку шип, потім полірування", "промпт → код → деплой", "у мене локально працює", "ще один рефактор"],
    en: ["vibe coding", "ship first, polish never", "prompt → build → ship", "it works on my machine", "one more refactor"]
  },

  statuses: {
    uk: ["деплою щось о 2 ночі", "рефакторю те, що й так працювало", "читаю логи замість документації", "додаю ще одну анімацію", "переписую CSS учетверте"],
    en: ["deploying something at 2am", "refactoring what already worked", "reading logs instead of docs", "adding one more animation", "rewriting the CSS for the fourth time"]
  },

  /* Як додати свій проєкт:
     1) скопіюй будь-який блок { ... } нижче і постав перед "]" ,
     2) заміни тексти. Можна писати або двомовно, як тут,
        або просто рядком — тоді текст буде однаковий для UA та EN:
        { name: "Nova", desc: "Телеграм-бот для обліку витрат.", tags: ["Python", "Bot"], url: "https://github.com/extremeowen/nova" },
     3) url можна лишити "" — тоді картка не буде клікабельною.
     Карток може бути 1, 3, 6 — сітка сама переносить рядки. */
  projects: [
    {
      name: { uk: "Відключення Волині (Svitlo)", en: "Volyn Outages (Svitlo)" },
      desc: {
        uk: "Android-застосунок для перегляду графіків погодинних відключень Волиньобленерго: парсить кольорову таблицю з офіційного віджета, визначає чергу (1.1–6.2) за адресою, автооновлення щохвилини та віджет для робочого екрана.",
        en: "Android app for Volynoblenergo hourly outage schedules: parses the official widget image cells into time intervals, finds queues (1.1–6.2) by address, auto-refreshes every minute, and includes a home-screen widget."
      },
      tags: ["Flutter", "Android", "Dart"],
      url: "https://github.com/extremeowen/svitlo",
      demo: "https://extremeowen.github.io/svitlo/"
    },
    {
      name: { uk: "MasterHub (курсова)", en: "MasterHub (coursework)" },
      desc: {
        uk: "Маркетплейс побутових послуг в Україні: модульний моноліт (api → service → domain → repository), авторизація через HttpOnly cookie, ролі user/admin, відгуки, адмін-панель, OpenTelemetry-спостережуваність та SPA на чистому JS.",
        en: "Ukrainian home-services marketplace: modular monolith (api → service → domain → repository), HttpOnly cookie auth, user/admin roles, reviews, admin panel, OpenTelemetry observability, and a vanilla JS SPA."
      },
      tags: ["Node.js", "JavaScript", "Architecture", "OpenTelemetry"],
      url: "https://github.com/extremeowen/masterhub-coursework"
    },
    {
      name: { uk: "MasterHub API", en: "MasterHub API" },
      desc: {
        uk: "Надійний REST CRUD API для замовлень: ADR-документація, OpenAPI 3.0.3 контракт, Idempotency-Key, rate limit (429), X-Request-Id, degraded mode (503), SQLite/PostgreSQL та CI-тести.",
        en: "Resilient REST CRUD API for orders featuring ADRs, an OpenAPI 3.0.3 contract, Idempotency-Key, rate limiting (429), X-Request-Id, degraded mode (503), SQLite/PostgreSQL, and CI tests."
      },
      tags: ["Node.js", "JavaScript", "REST API"],
      url: "https://github.com/extremeowen/masterhub"
    },
    {
      name: { uk: "UA TV (IPTV плагін)", en: "UA TV (IPTV plugin)" },
      desc: {
        uk: "JS-плагін для перегляду українських телеканалів із плейлиста iptv-org і телепрограми (EPG): категорії, пошук і вибір якості.",
        en: "JavaScript plugin for Ukrainian TV channels powered by iptv-org playlists and EPG guides, with category filters, search, and quality selection."
      },
      tags: ["JavaScript", "IPTV"],
      url: "https://github.com/extremeowen/uatv"
    },
    {
      name: { uk: "Фітнес Рулетка", en: "Fitness Roulette" },
      desc: {
        uk: "PWA для домашніх тренувань: колесо вправ, таймер, музика (YouTube / SoundCloud / локальний MP3), гейміфікація з XP і синхронізація через Firebase.",
        en: "Workout PWA: spinning exercise wheel, timer, music player (YouTube / SoundCloud / local MP3), XP gamification, and Firebase sync."
      },
      tags: ["PWA", "JavaScript", "Firebase"],
      url: "https://github.com/extremeowen/sport",
      demo: "https://extremeowen.github.io/sport/"
    },
    {
      name: { uk: "MiniBin", en: "MiniBin" },
      desc: {
        uk: "Компактна tray-утиліта для керування кошиком Windows на C#/.NET 10: стан у треї, очищення по Shift+кліку, drag & drop файлів, гарячі клавіші, автозапуск і власні іконки (ICO/PNG/GIF).",
        en: "Compact Windows tray utility for the Recycle Bin in C#/.NET 10: live status icon, Shift+click empty, drag & drop delete, hotkeys, autostart, and custom icons (ICO/PNG/GIF)."
      },
      tags: ["C#", ".NET", "Windows"],
      url: "https://github.com/extremeowen/minibin"
    },
    {
      name: { uk: "LED Clock", en: "LED Clock" },
      desc: {
        uk: "Годинник на LED-табло (Мульти-годинник): PWA з будильником, таймером і власними звуками, зібраний на Vite.",
        en: "LED-style multi-clock PWA with alarm, timer, and built-in sounds, built with Vite."
      },
      tags: ["PWA", "JavaScript", "Vite"],
      url: "https://github.com/extremeowen/app",
      demo: "https://extremeowen.github.io/app/"
    },
    {
      name: { uk: "Фітнес-снейки", en: "Fitness Snacks" },
      desc: {
        uk: "Мобільний PWA-трекер короткої домашньої активності: присідання, планка, прес і прогулянки.",
        en: "Mobile PWA tracker for quick daily home activity: squats, plank, abs, and walks."
      },
      tags: ["PWA", "JavaScript"],
      url: "https://github.com/extremeowen/my",
      demo: "https://extremeowen.github.io/my/"
    },
    {
      name: { uk: "Todo List", en: "Todo List" },
      desc: {
        uk: "Легкий офлайн-список завдань із маніфестом та сервіс-воркером — встановлюється на телефон як PWA.",
        en: "Lightweight offline task manager with a web manifest and service worker, installable as a PWA."
      },
      tags: ["PWA", "HTML", "JavaScript"],
      url: "https://github.com/extremeowen/ToDo-List",
      demo: "https://extremeowen.github.io/ToDo-List/"
    },
    {
      name: { uk: "Нагадування про воду (WATER 2.0)", en: "Water Reminder (WATER 2.0)" },
      desc: {
        uk: "Веб-додаток для контролю питного режиму зі звуковими нагадуваннями, темою світла/темна та інтерфейсом на Tailwind CSS.",
        en: "Water reminder web app with audio alerts, light/dark theme toggle, and a Tailwind CSS interface."
      },
      tags: ["JavaScript", "HTML", "Tailwind"],
      url: "https://github.com/extremeowen/WATER2.0",
      demo: "https://extremeowen.github.io/WATER2.0/"
    },
    {
      name: { uk: "owenvibe-site", en: "owenvibe-site" },
      desc: {
        uk: "Особистий сайт-візитка у стилі Apple без фреймворків: вкладки з #hash-роутингом, офлайн PWA, палітра команд Ctrl/⌘+K, UA/EN, тема й жива статистика з GitHub.",
        en: "Personal Apple-style card site with zero frameworks: #hash tabs, offline PWA, Ctrl/⌘+K command palette, UA/EN toggle, theme switcher, and live GitHub stats."
      },
      tags: ["PWA", "JavaScript", "HTML"],
      url: "https://github.com/extremeowen/owenvibe-site",
      demo: "https://extremeowen.is-a.dev/"
    },
    {
      name: { uk: "Lab 15 API (.NET)", en: "Lab 15 API (.NET)" },
      desc: {
        uk: "Демо REST API на C#/.NET для лабораторної з .NET MAUI: маршрути успішної відповіді, порожнього масиву, 503-помилки, битого JSON і затримки 15 с + Dockerfile для Render.",
        en: "Demo REST API in C#/.NET for a .NET MAUI lab: normal, empty, 503 error, invalid JSON, and 15s slow endpoints with a Dockerfile for Render."
      },
      tags: ["C#", ".NET", "REST API", "Lab"],
      url: "https://github.com/extremeowen/lab15api"
    },
    {
      name: { uk: "Flutter Lab 13 — Forms + Dio", en: "Flutter Lab 13 — Forms + Dio" },
      desc: {
        uk: "Лабораторна з Flutter: екрани входу, реєстрації та відновлення пароля з іменованою навігацією та HTTP-клієнтом Dio.",
        en: "Flutter lab: login, register, and reset-password screens with named routes and the Dio HTTP client."
      },
      tags: ["Flutter", "Dart", "Lab"],
      url: "https://github.com/extremeowen/labflutter13"
    },
    {
      name: { uk: "Flutter Lab 12 — Provider", en: "Flutter Lab 12 — Provider" },
      desc: {
        uk: "Демо керування станом у Flutter через Provider (ChangeNotifierProvider): динамічні радіуси заокруглення контейнера.",
        en: "Flutter state management demo using Provider (ChangeNotifierProvider) to control container border radii."
      },
      tags: ["Flutter", "Dart", "Lab"],
      url: "https://github.com/extremeowen/labflutter12"
    },
    {
      name: { uk: "Flutter Lab 10 — Text Previewer", en: "Flutter Lab 10 — Text Previewer" },
      desc: {
        uk: "Навчальний Flutter-застосунок попереднього перегляду тексту з передачею параметрів між екранами.",
        en: "Educational Flutter text previewer app passing user input between screens."
      },
      tags: ["Flutter", "Dart", "Lab"],
      url: "https://github.com/extremeowen/lab10-flutter"
    },
    {
      name: { uk: "Flutter Lab 9 — Forms Lab", en: "Flutter Lab 9 — Forms Lab" },
      desc: {
        uk: "Багатоекранні форми авторизації (логін, реєстрація, скидання пароля) на Flutter із Material 3 та іменованими маршрутами.",
        en: "Multi-screen auth forms (login, register, reset password) in Flutter using Material 3 and named routes."
      },
      tags: ["Flutter", "Dart", "Lab"],
      url: "https://github.com/extremeowen/lab09-flutter"
    },
    {
      name: { uk: "Flutter Lab 8 — Themed Forms", en: "Flutter Lab 8 — Themed Forms" },
      desc: {
        uk: "Реалізація кастомної теми (AppTheme) для екранів входу, реєстрації й відновлення пароля на Flutter.",
        en: "Custom light theme (AppTheme) applied to login, registration, and password reset screens in Flutter."
      },
      tags: ["Flutter", "Dart", "Lab"],
      url: "https://github.com/extremeowen/lab08-flutter"
    },
    {
      name: { uk: "Flutter Lab 7 — RGB Picker", en: "Flutter Lab 7 — RGB Picker" },
      desc: {
        uk: "Stateful-застосунок на Flutter для інтерактивного підбору RGB-кольору в реальному часі.",
        en: "Stateful Flutter app for interactive real-time RGB color picking."
      },
      tags: ["Flutter", "Dart", "Lab"],
      url: "https://github.com/extremeowen/lab07-flutter"
    },
    {
      name: { uk: "Flutter Lab 6 — Sign In UI", en: "Flutter Lab 6 — Sign In UI" },
      desc: {
        uk: "Перша навчальна робота з верстки екрана входу на Flutter.",
        en: "Introductory Flutter lab implementing a sign-in screen layout."
      },
      tags: ["Flutter", "Dart", "Lab"],
      url: "https://github.com/extremeowen/lab06"
    },
    {
      name: { uk: "OrderFlow — Architecture Module 1", en: "OrderFlow — Architecture Module 1" },
      desc: {
        uk: "Модуль з архітектури ПЗ: аналіз модульного моноліту OrderFlow, залежностей, trade-offs, метрик і плану змін.",
        en: "Software Architecture module analyzing the OrderFlow modular monolith, boundaries, trade-offs, metrics, and change plan."
      },
      tags: ["Node.js", "Architecture", "Lab"],
      url: "https://github.com/extremeowen/architecturemodule1"
    },
    {
      name: { uk: "Orders API — Web Module 1", en: "Orders API — Web Module 1" },
      desc: {
        uk: "Рефакторинг та аналіз Express Orders API: розділення HTTP/бізнес-логіки й даних, валідація, обробка помилок і load-тести.",
        en: "Refactoring and latency analysis of an Express Orders API: layered separation, validation, error handling, and load tests."
      },
      tags: ["Node.js", "JavaScript", "REST API", "Lab"],
      url: "https://github.com/extremeowen/vebmodule1"
    },
    {
      name: { uk: "Real-time Chat (FastAPI + React)", en: "Real-time Chat (FastAPI + React)" },
      desc: {
        uk: "Веб-чат у реальному часі через WebSocket: бекенд на FastAPI (Python), клієнт на React + Vite.",
        en: "Real-time WebSocket chat powered by a FastAPI (Python) backend and a React + Vite frontend."
      },
      tags: ["Python", "FastAPI", "React", "Lab"],
      url: "https://github.com/extremeowen/lab9web"
    },
    {
      name: { uk: "JWT Auth (FastAPI + React)", en: "JWT Auth (FastAPI + React)" },
      desc: {
        uk: "Система реєстрації й входу з JWT-токенами, хешуванням паролів bcrypt, захищеними ендпоінтами та UI на React + Axios.",
        en: "Registration and login system with JWT tokens, bcrypt password hashing, protected routes, and a React + Axios UI."
      },
      tags: ["Python", "FastAPI", "React", "Lab"],
      url: "https://github.com/extremeowen/Lab8web"
    },
    {
      name: { uk: "Dormitory API v2 (FastAPI + Alembic)", en: "Dormitory API v2 (FastAPI + Alembic)" },
      desc: {
        uk: "Розвиток REST API керування гуртожитками на FastAPI: міграції бази даних через Alembic та тести.",
        en: "Extended FastAPI REST API for dormitory management with Alembic migrations and automated tests."
      },
      tags: ["Python", "FastAPI", "REST API", "Lab"],
      url: "https://github.com/extremeowen/FastApiLab7"
    },
    {
      name: { uk: "Dormitory API (FastAPI)", en: "Dormitory API (FastAPI)" },
      desc: {
        uk: "REST API для студентських гуртожитків (кімнати, студенти, бронювання, комунальні платежі) на FastAPI, Pydantic і SQLite зі Swagger/ReDoc.",
        en: "REST API for student dormitories (rooms, students, bookings, utility payments) built with FastAPI, Pydantic, SQLite, and Swagger/ReDoc."
      },
      tags: ["Python", "FastAPI", "REST API", "Lab"],
      url: "https://github.com/extremeowen/FastApiLab6"
    },
    {
      name: { uk: "Architecture Lab 3 — Checkout (fork)", en: "Architecture Lab 3 — Checkout (fork)" },
      desc: {
        uk: "Практична робота 3 з архітектури ПЗ (ІПЗ-32): рефакторинг checkout-бекенду, чіткі межі Payments/Orders/Inventory і перевірка архітектури тестами.",
        en: "Software Architecture practical 3 (IPZ-32): checkout backend refactoring, strict Payments/Orders/Inventory boundaries, and automated architecture checks."
      },
      tags: ["TypeScript", "Node.js", "Architecture", "Lab"],
      url: "https://github.com/extremeowen/architecture-lab-3"
    },
    {
      name: { uk: "k8s-demo-app (fork)", en: "k8s-demo-app (fork)" },
      desc: {
        uk: "Навчальний демо-сервіс Node.js/Express для практики Docker і Kubernetes: probes (/healthz, /ready), ConfigMap/Secret, Service та Ingress.",
        en: "Educational Node.js/Express demo service for Docker and Kubernetes practice: probes (/healthz, /ready), ConfigMap/Secret, Service, and Ingress."
      },
      tags: ["Node.js", "Docker", "Kubernetes", "Lab"],
      url: "https://github.com/extremeowen/k8s-demo"
    }
  ],

  /* посилання «більше проєктів» під сіткою; якщо лишити "" — береться профіль GitHub */
  moreProjectsUrl: "https://github.com/extremeowen?tab=repositories",

  /* Аналітика — впиши одне з двох, і статистика почне рахуватись.
     Plausible: зареєструй сайт на plausible.io і впиши домен, напр. "extremeowen.netlify.app".
     GoatCounter: створи акаунт на goatcounter.com і впиши код, напр. "extremeowen". */
  analytics: {
    plausibleDomain: "",
    goatcounter: ""
  },

  /* Куди приходять повідомлення з форми «контакти». Обери один спосіб:
     1) Telegram через Netlify Function — functionUrl нижче (потрібен деплой через Git).
        Повідомлення прилітають у Telegram; токен бота лежить у змінних середовища Netlify.
     2) Netlify Forms — netlify: true і деплой на Netlify; заявки в адмінці + email.
     3) Formspree — endpoint з formspree.io.
     4) Просто пошта — впиши email вище; кнопка відкриє поштовий клієнт.
     Якщо все порожнє — текст копіюється в буфер. */
  contact: {
    functionUrl: "", // вмикається лише якщо деплоїш через Git із функцією в netlify/functions
    netlify: true,
    formEndpoint: ""
  },

  /* Нотатки: дата, заголовок і текст (порожній рядок = новий абзац). */
  notes: [
    {
      date: "2026-12-28",
      title: { uk: "Svitlo: як я навчив Flutter читати таблицю відключень", en: "Svitlo: teaching Flutter to read an outage table" },
      text: {
        uk: "Замість того щоби щоразу відкривати сайт обленерго, захотілося простого застосунку з віджетом. Найцікавішою частиною виявився парсинг офіційного зображення віджета: програма розбирає кольорові комірки на часові інтервали й не вгадує невідомі кольори.\n\nПошук черги (1.1–6.2) працює за адресою, графік автооновлюється щохвилини, а обрані адреси лишаються локально на телефоні.",
        en: "Instead of reopening the utility site every time, I wanted a clean Android app with a home-screen widget. The fun part was parsing the official widget image cells into exact time intervals without guessing unknown colors.\n\nQueue lookup (1.1–6.2) works by address, refreshes every minute, and keeps saved addresses strictly on-device."
      }
    },
    {
      date: "2026-12-20",
      title: { uk: "MasterHub: від лабораторної до курсового моноліту", en: "MasterHub: from lab API to a coursework monolith" },
      text: {
        uk: "У ЛНТУ проєкт MasterHub виріс із простого CRUD API до повноцінного маркетплейсу побутових послуг із шарами api → service → domain → repository, ADR-рішеннями, OpenAPI-контрактом та адмін-панеллю.\n\nОкремий кайф — додати інженерну надійність: Idempotency-Key, X-Request-Id, rate limit (429), degraded mode (503) і OpenTelemetry.",
        en: "At LNTU, MasterHub grew from a simple CRUD API into a full home-services marketplace with layered architecture (api → service → domain → repository), ADRs, an OpenAPI spec, and an admin panel.\n\nThe best part was wiring real reliability patterns: Idempotency-Key, X-Request-Id, rate limiting (429), degraded mode (503), and OpenTelemetry."
      }
    },
    {
      date: "2026-11-28",
      title: { uk: "UA TV та дрібні PWA: коли скрипт вирішує одну задачу", en: "UA TV and tiny PWAs: one script, one job" },
      text: {
        uk: "Не кожен проєкт має бути великим. UA TV — це один JS-файл, який підтягує українські канали з iptv-org і EPG-програму з пошуком і категоріями.\n\nТой самий принцип працює в Todo List, Water 2.0 і Фітнес-снейках: мінімум залежностей, запускається одразу й закриває конкретну щоденну задачу.",
        en: "Not every project needs to be huge. UA TV is a single JS file pulling Ukrainian channels from iptv-org plus EPG listings with search and category filters.\n\nThe same idea drives Todo List, Water 2.0, and Fitness Snacks: minimal dependencies, instant startup, solving one daily habit."
      }
    },
    {
      date: "2026-11-17",
      title: { uk: "Від ВОФК НУХТ до ЛНТУ: навіщо викладати всі лаби", en: "From VOFK NUFT to LNTU: why I publish my labs" },
      text: {
        uk: "Зібрав на GitHub майже весь навчальний шлях — від FastAPI + React (JWT-автентифікація, WebSocket-чат, гуртожитки з Alembic) у коледжі до Flutter (Provider, Dio, форми) і .NET mock API в університеті.\n\nКоли дивишся на старі й нові репозиторії поруч, найкраще видно прогрес: як від першого CRUD приходиш до архітектурних меж, тестів і спостережуваності.",
        en: "I keep most of my learning path public on GitHub — from FastAPI + React (JWT auth, WebSocket chat, Alembic migrations) in college to Flutter (Provider, Dio, forms) and a .NET mock API at university.\n\nSeeing old and new repos side by side makes progress obvious: going from basic CRUD to clear boundaries, tests, and observability."
      }
    },
    {
      date: "2026-03-02",
      title: { uk: "Чому я роблю PWA, а не «сайти»", en: "Why I build PWAs, not “sites”" },
      text: {
        uk: "Звичайна сторінка — це те, що закривають. Застосунок — те, що ставлять іконкою і відкривають звичкою. Браузер за останні роки підтягнув усе потрібне: сервіс-воркер, офлайн-кеш, манифест.\n\nТому мій чек-ліст простий: чи ставиться це на домашній екран і чи відкриється в ліфті без інтернету. Якщо ні — я ще не закінчив.",
        en: "A page gets closed; an app gets installed and opened out of habit. Browsers now have everything needed for that: service worker, offline cache, manifest.\n\nSo my checklist is short: can it sit on a home screen, and does it open in a lift with no signal. If not, I am not done."
      }
    },
    {
      date: "2026-02-11",
      title: { uk: "Колесо фортуни, яке стало тренуванням", en: "A wheel of fortune that became a workout app" },
      text: {
        uk: "Хотів зробити генератор випадкових вправ, а вийшов PWA з колесом, таймером, музикою з YouTube і системою XP.\n\nГоловний висновок: гейміфікація працює навіть на одній людині — на мені. Коли за тренування дають ранг, лінь стає слабшою за прогрес.",
        en: "It started as a random exercise picker; it ended up a PWA with a spinning wheel, timer, YouTube playlists and XP.\n\nThe takeaway: gamification works even for an audience of one. When a workout gives you a rank, laziness loses to progress."
      }
    },
    {
      date: "2026-01-20",
      title: { uk: "MiniBin: коли Windows не дає зручного кошика", en: "MiniBin: when Windows hides the bin" },
      text: {
        uk: "Windows дозволяє тримати кошик на робочому столі — у 2005-му. У 2026-му це виглядає як артефакт.\n\nMiniBin — tray-утиліта: іконка зі станом кошика, Shift+клік чистить, перетягування файлів працює. .NET 10, без зайвих вікон.",
        en: "Windows lets you keep the Recycle Bin on the desktop — in 2005. In 2026 it reads like an artifact.\n\nMiniBin is a tray app: an icon that shows empty/full, Shift+click to empty, drag & drop to delete. .NET 10, no extra windows."
      }
    }
  ],

  typingSpeed: 78,     // мс на символ
  holdTime: 1900,      // скільки тримати готову фразу
  statusEvery: 4200    // як часто змінюється рядок "зараз: ..."
};

/* ------------------------------------- 2. тексти UA / EN -------- */
const I18N = {
  uk: {
    pill: "вайб-кодер · завжди в релізі",
    nowLabel: "зараз",
    lede: "Роблю речі на відчуттях — половина інтуїції, половина кофеїну. Друкую менше, шиплю більше, а в проді правлю з посмішкою.",
    projectsTitle: "проєкти",
    moreProjects: "більше проєктів — на GitHub",
    aboutTitle: "про мене",
    about1: "Навчався у ВОФК НУХТ на спеціальності «Інженерія програмного забезпечення» (ІПЗ, 2021–2025). З 2025 року навчаюся в ЛНТУ (група ІПЗ-32). Роблю веб-додатки, мобільні утиліти та бекенд швидше, ніж встигаю їх документувати.",
    about2: "Люблю, коли софт поводиться просто і корисно: ставиться іконкою, працює офлайн, відкривається за секунду. Тому в моєму GitHub поруч живуть PWA, Android-застосунок Svitlo на Flutter, Windows-утиліта на .NET і курсовий маркетплейс MasterHub на Node.js.",
    tab_home: "головна",
    tab_projects: "проєкти",
    tab_about: "про мене",
    tab_cv: "CV",
    tab_notes: "нотатки",
    tab_contact: "контакти",
    cvTitle: "резюме",
    cvLead: "Коротко: що вмію, де вчився і що вже зробив.",
    cvExperience: "проєкти й досвід",
    cvItem1Title: "Відключення Волині (Svitlo) — Android-застосунок",
    cvItem1Text: "Flutter/Dart: парсинг офіційного графіка відключень Волиньобленерго, пошук черги (1.1–6.2) за адресою, автооновлення та віджет.",
    cvItem2Title: "MasterHub — курсовий маркетплейс",
    cvItem2Text: "Модульний моноліт (Node.js, Express, SQLite/PostgreSQL), ADR, OpenAPI, HttpOnly cookie auth, ролі, OpenTelemetry та SPA.",
    cvItem3Title: "UA TV — IPTV/EPG плагін",
    cvItem3Text: "JavaScript-плагін для українських телеканалів із плейлистами iptv-org, телепрограмою EPG, фільтрами категорій і пошуком.",
    cvItem4Title: "Фітнес Рулетка — PWA для тренувань",
    cvItem4Text: "Колесо випадкових вправ, таймер, музика (YouTube/SoundCloud/MP3), гейміфікація з XP і синхронізація через Firebase.",
    cvItem5Title: "MiniBin — утиліта для Windows",
    cvItem5Text: "Tray-застосунок на C#/.NET 10: стан кошика, очищення по Shift+кліку, drag & drop файлів, гарячі клавіші й власні іконки.",
    cvItem6Title: "LED Clock & owenvibe-site — PWA",
    cvItem6Text: "LED-годинник (Vite, будильник, таймер) та особистий сайт-візитка з офлайн-кешем, палітрою команд Ctrl/⌘+K і GitHub Actions.",
    cvItem7Title: "Фітнес-снейки, Todo List, WATER 2.0",
    cvItem7Text: "Набір компактних веб-утиліт і PWA для щоденних звичок: трекер активності, офлайн-список завдань, нагадування про воду.",
    cvItem8Title: "Flutter & .NET Labs (ЛНТУ)",
    cvItem8Text: "Лабораторні на Flutter (Provider, Dio, теми, форми, маршрутизація), демо REST API для .NET MAUI (Dockerfile), модулі з архітектури та k8s-demo.",
    cvItem9Title: "FastAPI + React Labs (ВОФК НУХТ)",
    cvItem9Text: "REST API для гуртожитків (Pydantic, SQLite, Alembic), JWT-автентифікація з bcrypt та WebSocket-чат у реальному часі.",
    cvEducation: "освіта",
    cvEdu1When: "2025—…",
    cvEdu1Title: "ЛНТУ · Інженерія програмного забезпечення (ІПЗ-32)",
    cvEdu1Text: "Архітектура ПЗ, веб-програмування, мобільна розробка (Flutter), .NET, DevOps, OpenTelemetry, Docker/Kubernetes.",
    cvEdu2When: "2021—2025",
    cvEdu2Title: "ВОФК НУХТ · Інженерія програмного забезпечення (ІПЗ)",
    cvEdu2Text: "Веб-технології, бази даних, ООП, Python/FastAPI, React, C#/.NET. Курсові та лабораторні — на GitHub.",
    cvSkills: "технології",
    offlineBadge: "офлайн-режим",
    backOnline: "Знову онлайн",
    gameLink: "vibe pong",
    gameTitle: "vibe pong",
    gameHint: "Рухай платформою мишкою, пальцем або стрілками. Переможи AI до 5 очок.",
    gameStart: "Почати",
    gameRestart: "Ще раз",
    gameScore: "Очки",
    gameBest: "Рекорд",
    gameOver: "Гру закінчено",
    gameIdle: "Готовий?",
    gameYou: "ти",
    gameAi: "AI",
    gameWin: "Ти переміг AI",
    gameLose: "AI забрав цей вайб",
    cvPrint: "Завантажити PDF",
    cvPrintHint: "або надрукувати",
    notesTitle: "нотатки",
    contactTitle: "контакти",
    contactLead: "Найшвидше — Telegram. Або залиш повідомлення нижче.",
    stackTitle: "стек",
    ctaProjects: "дивитись проєкти",
    ctaContact: "написати",
    formName: "Ім'я",
    formNamePh: "Як до тебе звертатись",
    formEmail: "пошта",
    formEmailPh: "твоя@пошта.com",
    formMessage: "Повідомлення",
    formMessagePh: "Що треба зробити?",
    formSend: "Надіслати",
    formNote: "Форма ще не підключена, тому текст скопіюється — вставиш його в Telegram.",
    formEmpty: "Напиши хоч слово в повідомленні",
    formEmailRequired: "Вкажи пошту — я маю куди відповісти",
    formEmailInvalid: "Це не схоже на пошту. Приклад: name@gmail.com",
    formSent: "Надіслано — відпишусь незабаром",
    formError: "Не вдалось надіслати. Спробуй Telegram.",
    paletteOpen: "Швидкий перехід (Ctrl/⌘ + K)",
    palettePlaceholder: "Куди перейти? вкладка, проєкт, посилання…",
    paletteHint: "↑↓ вибір · ↵ перейти · esc закрити",
    paletteEmpty: "Нічого не знайшлось",
    paletteTab: "вкладка",
    paletteProject: "проєкт",
    filterAll: "усі",
    updatedToday: "оновлено сьогодні",
    updatedDay: "оновлено вчора",
    updatedDays: "дн. тому",
    updatedMonths: "міс. тому",
    modalRepo: "Репозиторій",
    modalDemo: "Демо",
    helpTitle: "Клавіші",
    helpPalette: "палітра команд",
    helpHelp: "ця довідка",
    helpTabs: "перемикання вкладок",
    helpGame: "міні-гра",
    helpStart: "старт / рестарт гри",
    helpClose: "закрити будь-яке вікно",
    installText: "Поставити сайт іконкою на телефон?",
    installYes: "Встановити",
    installNo: "Пізніше",
    paletteTheme: "тема",
    paletteLang: "мова",
    paletteShare: "поділитися",
    paletteCopyMail: "пошта",
    paletteGame: "гра",
    paletteLink: "посилання",
    writeTelegram: "Написати в Telegram",
    demoLabel: "демо",
    shareTitle: "extremeowen — vibe coding",
    shareText: "Мій сайт-візитка: проєкти, стек і контакти",
    shareCopied: "Посилання скопійовано",
    shareTitleBtn: "Поділитися сайтом",
    updateReady: "Є нова версія сайту",
    updateAction: "Оновити",
    footer: "зроблено на вайбі",
    emailLabel: "Email",
    stackLabel: "Стек",
    linksLabel: "Посилання",
    themeTitle: "Перемкнути тему",
    langTitle: "Switch to English",
    copyHint: "Натисни, щоб скопіювати",
    copied: "Скопійовано: ",
    copyFail: "Не вдалось скопіювати: ",
    addLink: "Додай посилання у CONFIG.links.",
    description: "Вайб-кодер. Роблю речі на відчуттях, шиплю на інстинкті."
  },
  en: {
    pill: "vibe coder · always shipping",
    nowLabel: "now",
    lede: "I build things on feel — half intuition, half caffeine. Typing less, shipping more, fixing it in prod with a smile.",
    projectsTitle: "projects",
    moreProjects: "more projects on GitHub",
    aboutTitle: "about",
    about1: "Studied Software Engineering at VOFK NUFT (IPZ, 2021–2025). Since 2025, studying at Lutsk National Technical University (LNTU), group IPZ-32. I build web apps, mobile utilities, and backends faster than I document them.",
    about2: "I like software that stays simple and genuinely useful: installable, instant, working offline. That is why my GitHub mixes PWAs with the Svitlo Flutter Android app, the MiniBin .NET tray utility, and the MasterHub Node.js coursework marketplace.",
    tab_home: "home",
    tab_projects: "projects",
    tab_about: "about",
    tab_cv: "CV",
    tab_notes: "notes",
    tab_contact: "contact",
    cvTitle: "resume",
    cvLead: "Short version: what I can do, where I studied, what I built.",
    cvExperience: "projects & experience",
    cvItem1Title: "Volyn Outages (Svitlo) — Android app",
    cvItem1Text: "Flutter/Dart: parses official Volynoblenergo outage schedule images, looks up queues (1.1–6.2) by address, auto-refreshes, and includes a widget.",
    cvItem2Title: "MasterHub — coursework marketplace",
    cvItem2Text: "Modular monolith (Node.js, Express, SQLite/PostgreSQL), ADRs, OpenAPI, HttpOnly cookie auth, roles, OpenTelemetry, and vanilla JS SPA.",
    cvItem3Title: "UA TV — IPTV/EPG plugin",
    cvItem3Text: "JavaScript plugin for Ukrainian TV channels powered by iptv-org playlists, EPG guides, category filters, and search.",
    cvItem4Title: "Fitness Roulette — workout PWA",
    cvItem4Text: "Random exercise wheel, timer, music player (YouTube/SoundCloud/MP3), XP gamification, and Firebase sync.",
    cvItem5Title: "MiniBin — Windows utility",
    cvItem5Text: "C#/.NET 10 tray app: Recycle Bin status, Shift+click empty, drag & drop files, custom hotkeys, and custom icons.",
    cvItem6Title: "LED Clock & owenvibe-site — PWAs",
    cvItem6Text: "LED-style multi-clock (Vite, alarm, timer) and personal site with offline cache, Ctrl/⌘+K command palette, and GitHub Actions.",
    cvItem7Title: "Fitness Snacks, Todo List, WATER 2.0",
    cvItem7Text: "Compact web utilities and PWAs for daily habits: home workout tracker, offline task list, and water intake reminder.",
    cvItem8Title: "Flutter & .NET Labs (LNTU)",
    cvItem8Text: "Flutter labs (Provider, Dio, theming, forms, routing), .NET MAUI demo REST API (Dockerfile), architecture modules, and k8s-demo.",
    cvItem9Title: "FastAPI + React Labs (VOFK NUFT)",
    cvItem9Text: "Dormitory management REST API (Pydantic, SQLite, Alembic), JWT auth with bcrypt, and a real-time WebSocket chat.",
    cvEducation: "education",
    cvEdu1When: "2025—…",
    cvEdu1Title: "LNTU · Software Engineering (IPZ-32)",
    cvEdu1Text: "Software architecture, web engineering, Flutter mobile development, .NET, DevOps, OpenTelemetry, Docker/Kubernetes.",
    cvEdu2When: "2021—2025",
    cvEdu2Title: "VOFK NUFT · Software Engineering (IPZ)",
    cvEdu2Text: "Web technologies, databases, OOP, Python/FastAPI, React, C#/.NET. Coursework and labs are on GitHub.",
    cvSkills: "technologies",
    offlineBadge: "offline mode",
    backOnline: "Back online",
    gameLink: "vibe pong",
    gameTitle: "vibe pong",
    gameHint: "Move your paddle with mouse, finger or arrow keys. Beat the AI to 5.",
    gameStart: "Start",
    gameRestart: "Again",
    gameScore: "Score",
    gameBest: "Best",
    gameOver: "Game over",
    gameIdle: "Ready?",
    gameYou: "you",
    gameAi: "AI",
    gameWin: "You beat the AI",
    gameLose: "The AI stole the vibe",
    cvPrint: "Download PDF",
    cvPrintHint: "or print it",
    notesTitle: "notes",
    contactTitle: "contact",
    contactLead: "Telegram is fastest. Or leave a message below.",
    stackTitle: "stack",
    ctaProjects: "see projects",
    ctaContact: "say hi",
    formName: "Name",
    formNamePh: "How should I call you",
    formEmail: "email",
    formEmailPh: "you@example.com",
    formMessage: "Message",
    formMessagePh: "What do you need?",
    formSend: "Send",
    formNote: "The form is not connected yet — the text gets copied so you can paste it into Telegram.",
    formEmpty: "Write at least a few words",
    formEmailRequired: "Add your email so I can reply",
    formEmailInvalid: "That does not look like an email. Example: name@gmail.com",
    formSent: "Sent — I will reply soon",
    formError: "Could not send. Try Telegram instead.",
    paletteOpen: "Quick jump (Ctrl/⌘ + K)",
    palettePlaceholder: "Jump to… tab, project, link",
    paletteHint: "↑↓ select · ↵ go · esc close",
    paletteEmpty: "Nothing found",
    paletteTab: "tab",
    paletteProject: "project",
    filterAll: "all",
    updatedToday: "updated today",
    updatedDay: "updated yesterday",
    updatedDays: "days ago",
    updatedMonths: "months ago",
    modalRepo: "Repository",
    modalDemo: "Live demo",
    helpTitle: "Shortcuts",
    helpPalette: "command palette",
    helpHelp: "this help",
    helpTabs: "switch tabs",
    helpGame: "mini game",
    helpStart: "start / restart game",
    helpClose: "close any dialog",
    installText: "Add this site to your home screen?",
    installYes: "Install",
    installNo: "Later",
    paletteTheme: "theme",
    paletteLang: "language",
    paletteShare: "share",
    paletteCopyMail: "email",
    paletteGame: "game",
    paletteLink: "link",
    writeTelegram: "Message me on Telegram",
    demoLabel: "demo",
    shareTitle: "extremeowen — vibe coding",
    shareText: "My card: projects, stack and contacts",
    shareCopied: "Link copied",
    shareTitleBtn: "Share this site",
    updateReady: "A new version is available",
    updateAction: "Reload",
    footer: "made with vibe coding",
    emailLabel: "Email",
    stackLabel: "Stack",
    linksLabel: "Links",
    themeTitle: "Toggle theme",
    langTitle: "Перемкнути на українську",
    copyHint: "Click to copy",
    copied: "Copied: ",
    copyFail: "Could not copy: ",
    addLink: "Add the link in CONFIG.links.",
    description: "Vibe coder. Building things on feel, shipping on instinct."
  }
};

/* ------------------------------------------- дрібні хелпери ----- */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

let lang = document.documentElement.lang === "en" ? "en" : "uk";
const t = (key) => (I18N[lang] && I18N[lang][key]) || I18N.uk[key] || key;
const pick = (value) => {
  if (typeof value === "string") return value;
  if (!value) return "";
  return value[lang] ?? value.uk ?? Object.values(value)[0] ?? "";
};

/* --------------------------------------------- 3. тема ---------- */
const themeBtn = $("#themeToggle");
const themeMeta = $("#themeColor");
const systemDark = window.matchMedia("(prefers-color-scheme: dark)");
let savedTheme = null;

try {
  const stored = localStorage.getItem("theme");
  savedTheme = stored === "dark" || stored === "light" ? stored : null;
} catch (e) {}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  if (themeMeta) themeMeta.content = theme === "dark" ? "#0a0a0c" : "#f5f5f7";
  themeBtn.setAttribute("aria-label", t("themeTitle"));
  themeBtn.setAttribute("aria-pressed", String(theme === "dark"));
}

applyTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light");

themeBtn.addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  savedTheme = next;
  try {
    localStorage.setItem("theme", next);
  } catch (e) {}
  applyTheme(next);
});

systemDark.addEventListener?.("change", (event) => {
  if (!savedTheme) applyTheme(event.matches ? "dark" : "light");
});

/* --------------------------------------------- 4. мова ---------- */
const langBtn = $("#langToggle");

function applyLanguage(next) {
  lang = next === "en" ? "en" : "uk";
  document.documentElement.lang = lang;
  try {
    localStorage.setItem("lang", lang);
  } catch (e) {}

  $$("[data-i18n]").forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });

  $$("[data-i18n-aria]").forEach((el) => {
    el.setAttribute("aria-label", t(el.dataset.i18nAria));
  });

  const title = `${CONFIG.name} — vibe coding`;
  document.title = title;
  $$('meta[name="description"]').forEach((m) => (m.content = t("description")));
  $$('meta[property="og:description"]').forEach((m) => (m.content = t("description")));
  $$('meta[name="twitter:description"]').forEach((m) => (m.content = t("description")));
  $$('meta[property="og:title"], meta[name="twitter:title"]').forEach((m) => (m.content = title));

  langBtn.textContent = lang === "uk" ? "EN" : "UK";
  langBtn.title = t("langTitle");
  langBtn.setAttribute("aria-label", t("langTitle"));
  themeBtn.setAttribute("aria-label", t("themeTitle"));

  // назви вкладок
  // назви у верхніх вкладках (у нижній навігації текст живе в <span data-i18n>)
  $$(".tabs > .tab").forEach((tab) => {
    tab.textContent = t(`tab_${tab.dataset.tab}`);
  });

  const shareBtn = $("#shareBtn");
  if (shareBtn) {
    shareBtn.setAttribute("aria-label", t("shareTitleBtn"));
    shareBtn.title = t("shareTitleBtn");
  }

  const paletteInput = $("#paletteInput");
  if (paletteInput) paletteInput.placeholder = t("palettePlaceholder");

  // плейсхолдери з data-i18n-placeholder
  $$("[data-i18n-placeholder]").forEach((el) => {
    const key = el.dataset.i18nPlaceholder;
    if (key) el.placeholder = t(key);
  });

  const paletteToggle = $("#paletteToggle");
  if (paletteToggle) {
    paletteToggle.setAttribute("aria-label", t("paletteOpen"));
    paletteToggle.title = t("paletteOpen");
  }

  const emailLink = $("#emailLink");
  if (emailLink && CONFIG.email) emailLink.title = `${t("copyHint")}: ${CONFIG.email}`;

  renderFilters();
  renderProjects();
  renderNotes();
  startTypewriter();
  startStatus();
  moveIndicator();
  updateTitle(currentTabFromHash());
}

langBtn.addEventListener("click", () => applyLanguage(lang === "uk" ? "en" : "uk"));

/* ------------------------- 5. посилання, копіювання, тост ----- */
function normalizeLink(raw, key) {
  let url = String(raw || "").trim();
  if (!url) return "";
  if (/^https?:\/\//i.test(url)) return url;
  if (key === "telegram" || url.startsWith("@")) return "https://t.me/" + url.replace(/^@/, "");
  if (key === "github") return "https://github.com/" + url.replace(/^@/, "");
  return "";
}

function showToast(message, action) {
  let el = $("#toast");
  if (!el) {
    el = document.createElement("div");
    el.id = "toast";
    el.setAttribute("role", "status");
    el.setAttribute("aria-live", "polite");
    document.body.appendChild(el);
  }

  el.replaceChildren();

  const text = document.createElement("span");
  text.textContent = message;
  el.appendChild(text);

  if (action && action.label && typeof action.onClick === "function") {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "toast-action";
    button.textContent = action.label;
    button.addEventListener("click", () => {
      el.classList.remove("show");
      action.onClick();
    });
    el.appendChild(button);
  }

  el.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => el.classList.remove("show"), action ? 9000 : 2200);
}

async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(t("copied") + text);
    return;
  } catch (e) {
    /* деякі браузери не дають clipboard API без https — пробуємо старий спосіб */
  }

  const area = document.createElement("textarea");
  area.value = text;
  area.style.cssText = "position:fixed;top:0;left:0;opacity:0;";
  document.body.appendChild(area);
  area.select();
  try {
    document.execCommand("copy");
    showToast(t("copied") + text);
  } catch (e) {
    showToast(t("copyFail") + text);
  }
  area.remove();
}

function initLinks() {
  $$("[data-link]").forEach((a) => {
    const key = a.dataset.link;
    if (key === "email") return;

    const raw = CONFIG.links[key];
    const url = normalizeLink(raw, key);

    if (url) {
      a.href = url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      return;
    }

    if (raw) {
      const handle = String(raw).trim();
      a.href = "#";
      a.title = `${t("copyHint")}: ${handle}`;
      a.addEventListener("click", (event) => {
        event.preventDefault();
        copyToClipboard(handle);
      });
      return;
    }

    a.href = "#";
    a.title = t("addLink") + key;
    a.addEventListener("click", (event) => event.preventDefault());
  });

  const emailLink = $("#emailLink");
  if (emailLink) {
    if (CONFIG.email) {
      emailLink.hidden = false;
      emailLink.title = `${t("copyHint")}: ${CONFIG.email}`;
      emailLink.addEventListener("click", (event) => {
        event.preventDefault();
        copyToClipboard(CONFIG.email);
      });
    } else {
      emailLink.hidden = true;
    }
  }

  // «більше проєктів — на GitHub»
  const moreLink = $("#moreProjects");
  if (moreLink) {
    const fromConfig = CONFIG.moreProjectsUrl || "";
    const profile = normalizeLink(CONFIG.links.github, "github");
    const url = fromConfig || (profile ? profile.replace(/\/$/, "") + "?tab=repositories" : "");
    if (url) {
      moreLink.href = url;
      moreLink.hidden = false;
    } else {
      moreLink.hidden = true;
    }
  }

  // кнопка «Написати в Telegram» у контактах
  const tgLink = $("#tgContact");
  if (tgLink) {
    const tgUrl = normalizeLink(CONFIG.links.telegram, "telegram");
    if (tgUrl) {
      tgLink.href = tgUrl;
      tgLink.hidden = false;
    } else {
      tgLink.hidden = true;
    }
  }
}

/* ------------------------------------------- 6. аватар --------- */
function initAvatar() {
  const box = $("#avatar");
  const img = $("#avatarImg");
  if (!box || !img) return;

  if (CONFIG.avatar) {
    img.addEventListener("load", () => box.classList.add("has-photo"));
    img.addEventListener("error", () => {
      img.removeAttribute("src");
      box.classList.remove("has-photo");
    });
    img.src = CONFIG.avatar;
  }

  // легкий 3D-нахил за курсором (тільки мишка, не тач)
  if (reduceMotion.matches) return;
  if (!window.matchMedia("(pointer: fine)").matches) return;

  box.addEventListener("pointermove", (event) => {
    const rect = box.getBoundingClientRect();
    const dx = (event.clientX - rect.left - rect.width / 2) / (rect.width / 2);
    const dy = (event.clientY - rect.top - rect.height / 2) / (rect.height / 2);
    box.style.transform =
      `perspective(700px) rotateX(${(-dy * 8).toFixed(2)}deg) rotateY(${(dx * 8).toFixed(2)}deg) scale(1.03)`;
  });

  box.addEventListener("pointerleave", () => {
    box.style.transform = "";
  });
}

/* ------------------------------------------- 7. анімації -------- */
let twGeneration = 0;

function startTypewriter() {
  const el = $("#typed");
  if (!el) return;

  const generation = ++twGeneration;
  const phrases = (CONFIG.phrases[lang] || CONFIG.phrases.uk).slice();
  if (!phrases.length) return;

  if (reduceMotion.matches) {
    el.textContent = phrases[0];
    return;
  }

  let phraseIndex = 0;
  let charIndex = 0;
  let deleting = false;
  el.textContent = "";

  const tick = () => {
    if (generation !== twGeneration) return; // мову перемкнули — стара анімація не потрібна
    const phrase = phrases[phraseIndex];

    if (!deleting) {
      charIndex++;
      el.textContent = phrase.slice(0, charIndex);
      if (charIndex >= phrase.length) {
        deleting = true;
        return setTimeout(tick, CONFIG.holdTime);
      }
      return setTimeout(tick, CONFIG.typingSpeed + Math.random() * 55);
    }

    charIndex--;
    el.textContent = phrase.slice(0, charIndex);
    if (charIndex <= 0) {
      deleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      return setTimeout(tick, 320);
    }
    setTimeout(tick, 38 + Math.random() * 30);
  };

  setTimeout(tick, 520);
}

let statusGeneration = 0;

let liveStatus = { uk: "", en: "" };

/* «зараз:» бере реальний останній коміт із GitHub */
function applyLiveStatus() {
  const entries = Object.entries(projectState.stats || {}).filter(([, data]) => data && data.lastMessage && data.pushed_at);
  if (!entries.length) return;

  entries.sort((a, b) => new Date(b[1].pushed_at) - new Date(a[1].pushed_at));
  const [slug, data] = entries[0];
  const name = slug.split("/")[1];
  const raw = String(data.lastMessage).trim();
  const message = raw.length > 38 ? `${raw.slice(0, 38).trimEnd()}…` : raw;

  liveStatus = {
    uk: `${name}: ${message}`,
    en: `${name}: ${message}`,
  };

  if (typeof startStatus === "function") startStatus();
}

function startStatus() {
  const el = $("#statusText");
  if (!el) return;

  const generation = ++statusGeneration;
  const list = [liveStatus[lang], ...(CONFIG.statuses[lang] || [])].filter(Boolean);
  if (!list.length) {
    el.textContent = "";
    return;
  }

  let index = Math.floor(Math.random() * list.length);
  el.textContent = list[index];
  index = (index + 1) % list.length;

  if (reduceMotion.matches) return;

  const loop = () => {
    if (generation !== statusGeneration) return;
    el.style.opacity = "0";
    setTimeout(() => {
      if (generation !== statusGeneration) return;
      el.textContent = list[index];
      index = (index + 1) % list.length;
      el.style.opacity = "";
    }, 300);
    setTimeout(loop, CONFIG.statusEvery);
  };

  setTimeout(loop, CONFIG.statusEvery);
}

/* ------------------------------------------- проєкти ------------ */
const ARROW_SVG =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" ' +
  'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"/></svg>';

const projectState = { filter: "all", stats: {} };

function repoSlug(url) {
  const m = String(url || "").match(/github\.com\/([^/]+)\/([^/?#]+)/i);
  return m ? `${m[1]}/${m[2]}` : "";
}

function relativeTime(iso) {
  if (!iso) return "";
  const diff = Date.now() - new Date(iso).getTime();
  const days = Math.round(diff / 86400000);
  if (days <= 0) return t("updatedToday");
  if (days === 1) return t("updatedDay");
  if (days < 30) return `${days} ${t("updatedDays")}`;
  const months = Math.round(days / 30);
  return `${months} ${t("updatedMonths")}`;
}

function renderProjects() {
  const grid = $("#projectGrid");
  if (!grid) return;
  grid.replaceChildren();

  const all = CONFIG.projects;
  const projects = projectState.filter === "all" ? all : all.filter((p) => (p.tags || []).includes(projectState.filter));

  projects.forEach((project, projectIndex) => {
    const url = normalizeLink(project.url, "project") || project.url || "";
    const demo = normalizeLink(project.demo, "project") || project.demo || "";
    const stats = projectState.stats[repoSlug(url)];

    const card = document.createElement("div");
    card.className = "card";
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", pick(project.name));
    card.style.setProperty("--hue", String((206 + projectIndex * 46) % 360));

    // спарклайн активності: останні 12 тижнів комітів
    let sparkEl = null;
    if (stats && Array.isArray(stats.weekly) && stats.weekly.filter((v) => v > 0).length >= 2) {
      const spark = document.createElement("div");
      spark.className = "card-spark";
      spark.setAttribute("aria-hidden", "true");

      const weeks = stats.weekly.slice(-12);
      const peak = Math.max(1, ...weeks);

      weeks.forEach((value) => {
        const bar = document.createElement("span");
        const height = value === 0 ? 4 : Math.max(8, Math.round((value / peak) * 26));
        bar.style.height = `${height}px`;
        bar.style.opacity = value === 0 ? "0.22" : String(0.4 + (value / peak) * 0.6);
        spark.appendChild(bar);
      });

      sparkEl = spark;
    }

    const name = document.createElement("div");
    name.className = "name";

    const title = document.createElement("span");
    title.textContent = pick(project.name);
    name.appendChild(title);
    if (url) name.insertAdjacentHTML("beforeend", ARROW_SVG);

    const desc = document.createElement("p");
    desc.className = "desc";
    desc.textContent = pick(project.desc);

    let metaEl = null;
    let commitEl = null;
    if (stats && (stats.stars || stats.language)) {
      const meta = document.createElement("div");
      meta.className = "card-stats";

      if (stats.stars) {
        const stars = document.createElement("span");
        stars.textContent = `★ ${stats.stars}`;
        meta.appendChild(stars);
      }

      if (stats.language) {
        if (meta.childNodes.length) {
          const sep = document.createElement("span");
          sep.className = "dot-sep";
          sep.textContent = "·";
          meta.appendChild(sep);
        }
        const lang = document.createElement("span");
        lang.textContent = stats.language;
        meta.appendChild(lang);
      }

      if (stats.pushed_at) {
        const sep = document.createElement("span");
        sep.className = "dot-sep";
        sep.textContent = "·";
        meta.appendChild(sep);

        const updated = document.createElement("span");
        updated.textContent = relativeTime(stats.pushed_at);
        meta.appendChild(updated);
      }

      metaEl = meta;
    }

    // останній коміт — «живий» рядок замість скріншота
    if (stats && stats.lastMessage) {
      const commit = document.createElement("p");
      commit.className = "card-commit";

      const mark = document.createElement("span");
      mark.className = "commit-mark";
      mark.setAttribute("aria-hidden", "true");
      mark.textContent = "›";

      const text = document.createElement("span");
      text.textContent = stats.lastMessage;

      commit.append(mark, text);
      commitEl = commit;
    }

    const tags = document.createElement("div");
    tags.className = "tags";
    (project.tags || []).forEach((tag) => {
      const chip = document.createElement("span");
      chip.textContent = tag;
      tags.appendChild(chip);
    });

    const foot = document.createElement("div");
    foot.className = "card-foot";
    foot.appendChild(tags);

    if (demo) {
      const demoLink = document.createElement("a");
      demoLink.className = "card-demo";
      demoLink.href = demo;
      demoLink.target = "_blank";
      demoLink.rel = "noopener noreferrer";
      demoLink.textContent = `${t("demoLabel")} ↗`;
      demoLink.addEventListener("click", (event) => event.stopPropagation());
      foot.appendChild(demoLink);
    }

    card.append(...[name, desc, sparkEl, metaEl, commitEl, foot].filter(Boolean));

    const open = () => openProjectModal(project);
    card.addEventListener("click", open);
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        open();
      }
    });

    grid.appendChild(card);
  });
}

/* ---------------------------------- фільтри + модалка ---------- */
function renderFilters() {
  const host = $("#projectFilters");
  if (!host) return;
  host.replaceChildren();

  const counts = new Map();
  CONFIG.projects.forEach((p) => {
    (p.tags || []).forEach((tag) => counts.set(tag, (counts.get(tag) || 0) + 1));
  });
  const tags = [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .map(([tag]) => tag)
    .slice(0, 8);
  const options = [{ key: "all", label: t("filterAll") }, ...tags.map((tag) => ({ key: tag, label: tag }))];

  options.forEach((option) => {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "chip";
    chip.textContent = option.label;
    chip.setAttribute("aria-pressed", String(projectState.filter === option.key));
    chip.addEventListener("click", () => {
      projectState.filter = option.key;
      renderFilters();
      renderProjects();
    });
    host.appendChild(chip);
  });
}

function openProjectModal(project) {
  const modal = $("#projectModal");
  if (!modal) return;

  const title = $("#projectModalTitle");
  const desc = $("#projectModalDesc");
  const tags = $("#projectModalTags");
  const repo = $("#projectModalRepo");
  const demo = $("#projectModalDemo");
  const stats = projectState.stats[repoSlug(project.url)];

  title.textContent = pick(project.name);
  desc.textContent = pick(project.desc);

  tags.replaceChildren();
  (project.tags || []).forEach((tag) => {
    const chip = document.createElement("span");
    chip.textContent = tag;
    tags.appendChild(chip);
  });

  const repoUrl = normalizeLink(project.url, "project") || project.url || "";
  const demoUrl = normalizeLink(project.demo, "project") || project.demo || "";

  repo.hidden = !repoUrl;
  if (repoUrl) repo.href = repoUrl;

  demo.hidden = !demoUrl;
  if (demoUrl) demo.href = demoUrl;

  modal.hidden = false;
  document.body.style.overflow = "hidden";
  lastFocused = document.activeElement;
  const close = modal.querySelector(".modal-close");
  if (close) close.focus();
}

function closeProjectModal() {
  const modal = $("#projectModal");
  if (!modal) return;
  modal.hidden = true;
  document.body.style.overflow = "";
  if (lastFocused && lastFocused.focus) lastFocused.focus();
}

/* ---------------------------------- статистика GitHub ---------- */
async function loadRepoStats() {
  const CACHE_KEY = "repoStats";
  const TTL = 24 * 60 * 60 * 1000;

  try {
    const cached = JSON.parse(localStorage.getItem(CACHE_KEY) || "null");
    if (cached && Date.now() - cached.at < TTL) {
      projectState.stats = cached.data || {};
      renderProjects();
      applyLiveStatus();
      return;
    }
  } catch (e) {}

  // 1) статичний файл, який оновлює GitHub Action — без запитів до API
  try {
    const response = await fetch(`repos.json?v=${Math.floor(Date.now() / 3600000)}`, { cache: "no-store" });
    if (response.ok) {
      const json = await response.json();
      const data = json.repos || {};
      if (Object.keys(data).length) {
        projectState.stats = data;
        try {
          localStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), data }));
        } catch (e) {}
        renderProjects();
        applyLiveStatus();
        return;
      }
    }
  } catch (e) {
    /* файлу ще немає — падаємо на API */
  }

  await loadRepoStatsFromApi();
}

async function loadRepoStatsFromApi() {
  const CACHE_KEY = "repoStats";

  const names = [...new Set(CONFIG.projects.map((p) => repoSlug(p.url)).filter(Boolean).map((s) => s.split("/")[1]))];
  if (!names.length) return;

  try {
    const response = await fetch("https://api.github.com/users/extremeowen/repos?per_page=100&sort=pushed", {
      headers: { Accept: "application/vnd.github+json" },
    });
    if (!response.ok) return;

    const repos = await response.json();
    const data = {};
    const targets = [];

    repos.forEach((repo) => {
      if (!names.includes(repo.name)) return;
      const slug = `${repo.owner.login}/${repo.name}`;
      data[slug] = {
        stars: repo.stargazers_count,
        language: repo.language,
        pushed_at: repo.pushed_at,
      };
      targets.push(slug);
    });

    // додатково: останній коміт + тижнева активність (12 тижнів для спарклайну)
    await Promise.all(
      targets.map(async (slug) => {
        const [commitRes, partRes] = await Promise.all([
          fetch(`https://api.github.com/repos/${slug}/commits?per_page=1`, {
            headers: { Accept: "application/vnd.github+json" },
          }).catch(() => null),
          fetch(`https://api.github.com/repos/${slug}/stats/participation`, {
            headers: { Accept: "application/vnd.github+json" },
          }).catch(() => null),
        ]);

        if (commitRes && commitRes.ok) {
          try {
            const commits = await commitRes.json();
            const message = commits?.[0]?.commit?.message || "";
            data[slug].lastMessage = message.split("\n")[0].slice(0, 64);
          } catch (e) {}
        }

        if (partRes && partRes.ok) {
          try {
            const participation = await partRes.json();
            if (Array.isArray(participation?.all)) data[slug].weekly = participation.all;
          } catch (e) {}
        }
      })
    );

    projectState.stats = data;
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), data }));
    } catch (e) {}
    renderProjects();
    applyLiveStatus();
  } catch (e) {
    /* офлайн або ліміт API — просто без статистики */
  }
}

/* ------------------------------------------- частинки ----------- */
function initParticles() {
  const canvas = $("#bg");
  if (!canvas) return;
  const ctx = canvas.getContext("2d", { alpha: true });
  if (!ctx) return;

  const darkQuery = window.matchMedia("(prefers-color-scheme: dark)");
  let width = 0;
  let height = 0;
  let dots = [];
  let mouse = { x: 0, y: 0, tx: 0, ty: 0 };

  const themeIsDark = () => document.documentElement.dataset.theme === "dark";
  const pickColor = () => (themeIsDark() ? "255, 255, 255" : "0, 0, 0");
  const tone = () => (themeIsDark() ? 1 : 0.72);

  function seed() {
    const count = Math.max(24, Math.min(84, Math.round((width * height) / 28000)));
    dots = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.2 + 0.45,
      vx: (Math.random() - 0.5) * 0.16,
      vy: (Math.random() - 0.5) * 0.16,
      a: Math.random() * 0.42 + 0.22,
      depth: Math.random() * 0.7 + 0.3,
      tw: Math.random() * Math.PI * 2,
      tws: Math.random() * 0.012 + 0.004
    }));
  }

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = width + "px";
    canvas.style.height = height + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    seed();
  }

  function paintDot(x, y, radius, alpha) {
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(" + pickColor() + "," + alpha.toFixed(3) + ")";
    ctx.fill();
  }

  function frame() {
    mouse.x += (mouse.tx - mouse.x) * 0.05;
    mouse.y += (mouse.ty - mouse.y) * 0.05;
    ctx.clearRect(0, 0, width, height);

    const color = pickColor();
    const factor = tone();

    for (const dot of dots) {
      dot.x += dot.vx;
      dot.y += dot.vy;
      dot.tw += dot.tws;

      if (dot.x < -20) dot.x = width + 20;
      if (dot.x > width + 20) dot.x = -20;
      if (dot.y < -20) dot.y = height + 20;
      if (dot.y > height + 20) dot.y = -20;

      const px = dot.x - mouse.x * 14 * dot.depth;
      const py = dot.y - mouse.y * 14 * dot.depth;
      const alpha = Math.max(0.05, dot.a * factor * (0.6 + 0.4 * Math.sin(dot.tw)));

      ctx.beginPath();
      ctx.arc(px, py, dot.r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(" + color + "," + alpha.toFixed(3) + ")";
      ctx.fill();
    }

    requestAnimationFrame(frame);
  }

  window.addEventListener("resize", resize, { passive: true });
  window.addEventListener(
    "pointermove",
    (event) => {
      mouse.tx = (event.clientX / width - 0.5) * 2;
      mouse.ty = (event.clientY / height - 0.5) * 2;
    },
    { passive: true }
  );

  resize();

  if (reduceMotion.matches) {
    ctx.clearRect(0, 0, width, height);
    dots.forEach((dot) => paintDot(dot.x, dot.y, dot.r, dot.a * tone()));
    return;
  }

  requestAnimationFrame(frame);
}

/* --------------------------------------- 8. вкладки / роутер ---- */
const TAB_IDS = ["home", "projects", "about", "cv", "notes", "contact"];

function currentTabFromHash() {
  const id = (location.hash || "").replace(/^#/, "").toLowerCase();
  return TAB_IDS.includes(id) ? id : "home";
}

function updateTitle(tabId) {
  document.title = `${CONFIG.name} — ${t(`tab_${tabId}`)}`;
}

function moveIndicator() {
  const indicator = $("#tabIndicator");
  const active = $('.tab[aria-selected="true"]');
  if (!indicator || !active) return;
  indicator.style.width = `${active.offsetWidth}px`;
  indicator.style.transform = `translateX(${active.offsetLeft}px)`;
}

let activeTabId = null;

function activateTab(id, { updateHash = true, scroll = true } = {}) {
  if (!TAB_IDS.includes(id)) id = "home";

  const previous = activeTabId;

  $$(".tab").forEach((tab) => {
    const active = tab.dataset.tab === id;
    tab.setAttribute("aria-selected", String(active));
    tab.tabIndex = active ? 0 : -1;
  });

  $$(".panel").forEach((panel) => {
    const active = panel.dataset.panel === id;
    panel.classList.toggle("is-active", active);
    panel.hidden = !active;

    if (!active) return;

    // напрямок анімації: вліво/вправо залежно від порядку вкладок
    panel.classList.remove("from-left", "from-right");
    if (previous && previous !== id) {
      const toRight = TAB_IDS.indexOf(id) > TAB_IDS.indexOf(previous);
      panel.classList.add(toRight ? "from-right" : "from-left");
    }
  });

  activeTabId = id;

  moveIndicator();
  updateTitle(id);

  if (updateHash && location.hash !== `#${id}`) {
    history.pushState(null, "", `#${id}`);
  }

  if (scroll) window.scrollTo({ top: 0, behavior: "auto" });
}

function initTabs() {
  $$(".tab").forEach((tab) => {
    tab.addEventListener("click", () => activateTab(tab.dataset.tab));

    tab.addEventListener("keydown", (event) => {
      const index = TAB_IDS.indexOf(tab.dataset.tab);
      let next = null;

      if (event.key === "ArrowRight") next = (index + 1) % TAB_IDS.length;
      if (event.key === "ArrowLeft") next = (index - 1 + TAB_IDS.length) % TAB_IDS.length;
      if (event.key === "Home") next = 0;
      if (event.key === "End") next = TAB_IDS.length - 1;
      if (next === null) return;

      event.preventDefault();
      $(`#tab-${TAB_IDS[next]}`).focus();
      activateTab(TAB_IDS[next]);
    });
  });

  window.addEventListener("hashchange", () => activateTab(currentTabFromHash(), { updateHash: false }));
  window.addEventListener("resize", moveIndicator);

  activateTab(currentTabFromHash(), { updateHash: false, scroll: false });
}

function initSwipe() {
  const page = $(".page");
  if (!page) return;

  let startX = 0;
  let startY = 0;
  let tracking = false;

  page.addEventListener("pointerdown", (event) => {
    if (event.pointerType === "mouse") return;
    const tag = (event.target.tagName || "").toLowerCase();
    if (["input", "textarea", "select", "a", "button"].includes(tag)) return;
    startX = event.clientX;
    startY = event.clientY;
    tracking = true;
  });

  page.addEventListener("pointerup", (event) => {
    if (!tracking) return;
    tracking = false;

    const dx = event.clientX - startX;
    const dy = event.clientY - startY;
    if (Math.abs(dx) < 64 || Math.abs(dx) < Math.abs(dy) * 1.4) return;

    const index = TAB_IDS.indexOf(currentTabFromHash());
    const next = dx < 0 ? index + 1 : index - 1;
    if (next < 0 || next >= TAB_IDS.length) return;
    activateTab(TAB_IDS[next]);
  });
}

/* ------------------------------------- 9. командна палітра ------ */
function paletteItems() {
  const items = TAB_IDS.map((id) => ({
    label: t(`tab_${id}`),
    kicker: t("paletteTab"),
    action: () => activateTab(id),
  }));

  CONFIG.projects.forEach((project) => {
    const url = project.url || "";
    items.push({
      label: pick(project.name),
      kicker: t("paletteProject"),
      action: () => {
        if (url) window.open(url, "_blank", "noopener");
        else activateTab("projects");
      },
    });
  });

  ["github", "telegram"].forEach((key) => {
    const url = normalizeLink(CONFIG.links[key], key);
    if (!url) return;
    items.push({
      label: key === "github" ? "GitHub" : "Telegram",
      kicker: t("paletteLink"),
      action: () => window.open(url, "_blank", "noopener"),
    });
  });

  if (CONFIG.email) {
    items.push({
      label: CONFIG.email,
      kicker: t("paletteLink"),
      action: () => copyToClipboard(CONFIG.email),
    });
  }

  items.push({
    label: t("gameLink"),
    kicker: t("paletteGame"),
    action: () => {
      const link = $("#gameLink");
      if (link) link.click();
    },
  });

  // команди-дії
  items.push({
    label: t("themeTitle"),
    kicker: t("paletteTheme"),
    action: () => {
      const themeBtn = $("#themeToggle");
      if (themeBtn) themeBtn.click();
    },
  });

  items.push({
    label: t("langTitle"),
    kicker: t("paletteLang"),
    action: () => {
      const langBtn = $("#langToggle");
      if (langBtn) langBtn.click();
    },
  });

  items.push({
    label: t("shareTitleBtn"),
    kicker: t("paletteShare"),
    action: () => {
      const shareBtn = $("#shareBtn");
      if (shareBtn) shareBtn.click();
    },
  });

  return items;
}

function initPalette() {
  const root = $("#palette");
  const input = $("#paletteInput");
  const list = $("#paletteList");
  if (!root || !input || !list) return;

  let items = [];
  let active = 0;

  const filtered = () => {
    const query = input.value.trim().toLowerCase();
    return items.filter((item) => item.label.toLowerCase().includes(query));
  };

  const render = () => {
    const results = filtered();
    active = Math.min(active, Math.max(0, results.length - 1));
    list.replaceChildren();

    if (!results.length) {
      const empty = document.createElement("li");
      empty.className = "palette-empty";
      empty.textContent = t("paletteEmpty");
      list.appendChild(empty);
      return;
    }

    results.forEach((item, index) => {
      const li = document.createElement("li");
      li.className = "palette-item";
      li.setAttribute("role", "option");
      li.setAttribute("aria-selected", String(index === active));

      const label = document.createElement("span");
      label.textContent = item.label;

      const kicker = document.createElement("span");
      kicker.className = "kicker";
      kicker.textContent = item.kicker;

      li.append(label, kicker);
      li.addEventListener("pointerdown", (event) => {
        event.preventDefault();
        closePalette();
        item.action();
      });
      list.appendChild(li);
    });
  };

  const openPalette = () => {
    items = paletteItems();
    active = 0;
    input.value = "";
    render();
    root.hidden = false;
    document.body.style.overflow = "hidden";
    setTimeout(() => input.focus(), 10);
  };

  const closePalette = () => {
    root.hidden = true;
    document.body.style.overflow = "";
  };

  const runActive = () => {
    const item = filtered()[active];
    if (!item) return;
    closePalette();
    item.action();
  };

  input.addEventListener("input", () => {
    active = 0;
    render();
  });

  input.addEventListener("keydown", (event) => {
    const count = filtered().length;

    if (event.key === "Escape") {
      event.preventDefault();
      closePalette();
    } else if (event.key === "ArrowDown" && count) {
      event.preventDefault();
      active = (active + 1) % count;
      render();
    } else if (event.key === "ArrowUp" && count) {
      event.preventDefault();
      active = (active - 1 + count) % count;
      render();
    } else if (event.key === "Enter") {
      event.preventDefault();
      runActive();
    }
  });

  root.addEventListener("click", (event) => {
    if (event.target.hasAttribute("data-palette-close")) closePalette();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey)) {
      event.preventDefault();
      root.hidden ? openPalette() : closePalette();
    }
    if (event.key === "Escape" && !root.hidden) closePalette();
  });

  const controls = $(".controls");
  if (controls) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "ghost ghost-text";
    button.id = "paletteToggle";
    button.textContent = /Mac|iPhone|iPad/.test(navigator.platform || "") ? "⌘K" : "Ctrl K";
    button.setAttribute("aria-label", t("paletteOpen"));
    button.title = t("paletteOpen");
    button.addEventListener("click", openPalette);
    controls.insertBefore(button, controls.firstChild);
  }
}

/* -------------------------------------------- нотатки ---------- */
function renderNotes() {
  const host = $("#notesList");
  if (!host) return;
  host.replaceChildren();

  (CONFIG.notes || []).forEach((note) => {
    const article = document.createElement("article");
    article.className = "note";

    const time = document.createElement("time");
    time.dateTime = note.date || "";
    time.textContent = note.date || "";

    const title = document.createElement("h3");
    title.textContent = pick(note.title);

    article.append(time, title);

    String(pick(note.text) || "")
      .split(/\n{2,}/)
      .forEach((chunk) => {
        const p = document.createElement("p");
        p.textContent = chunk.trim();
        article.appendChild(p);
      });

    host.appendChild(article);
  });
}

/* ------------------------------------------- контакти ---------- */
function initContact() {
  const form = $("#contactForm");
  if (!form) return;

  const note = $("#formNote");
  const functionUrl = String(CONFIG.contact.functionUrl || "").trim();
  const useNetlify = Boolean(CONFIG.contact.netlify);
  const endpoint = String(CONFIG.contact.formEndpoint || "").trim();
  const hasChannel = Boolean(functionUrl) || useNetlify || Boolean(endpoint) || Boolean(CONFIG.email);

  // якщо канал є — підказка «текст скопіюється» більше не потрібна
  if (note) note.hidden = hasChannel;

  // пересилання в Telegram через Netlify Function (токен на сервері)
  const sendToFunction = async () => {
    const data = new FormData(form);
    const response = await fetch(functionUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        name: String(data.get("name") || ""),
        contact: String(data.get("email") || ""),
        message: String(data.get("message") || ""),
        "bot-field": String(data.get("bot-field") || ""),
      }),
    });
    if (!response.ok) throw new Error(String(response.status));
  };

  const sendNetlify = async () => {
    const body = new URLSearchParams();
    new FormData(form).forEach((value, key) => body.append(key, String(value)));
    body.set("form-name", "contact");

    const response = await fetch("/", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: body.toString(),
    });
    if (!response.ok) throw new Error(String(response.status));
  };

  const sendFormspree = async () => {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { Accept: "application/json" },
      body: new FormData(form),
    });
    if (!response.ok) throw new Error(String(response.status));
  };

  const emailField = $("#cf-email");
  const emailWrap = emailField ? emailField.closest(".field") : null;
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;

  const markEmail = (invalid) => {
    if (!emailWrap) return;
    emailWrap.classList.toggle("is-invalid", Boolean(invalid));
    if (emailField) emailField.setAttribute("aria-invalid", String(Boolean(invalid)));
  };

  if (emailField) {
    emailField.addEventListener("input", () => {
      if (emailWrap && emailWrap.classList.contains("is-invalid")) {
        if (EMAIL_RE.test(emailField.value.trim())) markEmail(false);
      }
    });

    emailField.addEventListener("blur", () => {
      const value = emailField.value.trim();
      if (value && !EMAIL_RE.test(value)) markEmail(true);
    });
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const message = form.elements.message.value.trim();
    if (!message) {
      showToast(t("formEmpty"));
      form.elements.message.focus();
      return;
    }

    const email = form.elements.email.value.trim();
    if (!email) {
      showToast(t("formEmailRequired"));
      form.elements.email.focus();
      markEmail(true);
      return;
    }

    if (!EMAIL_RE.test(email)) {
      showToast(t("formEmailInvalid"));
      form.elements.email.focus();
      markEmail(true);
      return;
    }

    markEmail(false);

    const name = form.elements.name.value.trim();
    const contact = email;

    if (functionUrl || useNetlify || endpoint) {
      const button = form.querySelector(".submit");
      button.disabled = true;
      try {
        let sent = false;

        // 1) Telegram через функцію (якщо вже задеплоєна)
        if (functionUrl) {
          try {
            await sendToFunction();
            sent = true;
          } catch (error) {
            /* функція ще не задеплоєна — падаємо далі, на Netlify Forms */
          }
        }

        // 2) Netlify Forms
        if (!sent && useNetlify) {
          await sendNetlify();
          sent = true;
        }

        // 3) Formspree
        if (!sent && endpoint) {
          await sendFormspree();
          sent = true;
        }

        if (!sent) throw new Error("no channel");

        form.reset();
        showToast(t("formSent"));
        celebrate();
      } catch (error) {
        showToast(t("formError"));
      } finally {
        button.disabled = false;
      }
      return;
    }

    const composed = [message, "", name ? `${t("formName")}: ${name}` : "", contact ? `${t("formEmail")}: ${contact}` : ""]
      .filter(Boolean)
      .join("\n");

    if (CONFIG.email) {
      const subject = encodeURIComponent(`Повідомлення з сайту — ${CONFIG.name}`);
      location.href = `mailto:${CONFIG.email}?subject=${subject}&body=${encodeURIComponent(composed)}`;
      return;
    }

    await copyToClipboard(composed);
  });
}

/* ------------------------------------------- 9. «вгору» --------- */
function initBackToTop() {
  const button = $("#toTop");
  if (!button) return;

  let ticking = false;
  const update = () => {
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    // на коротких сторінках поріг нижчий, інакше кнопка ніколи не з'явиться
    const limit = Math.min(480, Math.max(180, maxScroll * 0.25));
    const show = maxScroll > 120 && window.scrollY > limit;
    button.hidden = false; // тримаємо в DOM, керуємо класом
    button.classList.toggle("is-visible", show);
    button.tabIndex = show ? 0 : -1;
    button.setAttribute("aria-hidden", String(!show));
    document.body.classList.toggle("is-scrolled", window.scrollY > 6);
    ticking = false;
  };

  button.hidden = false;
  update();

  window.addEventListener(
    "scroll",
    () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    },
    { passive: true }
  );

  button.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: reduceMotion.matches ? "auto" : "smooth" });
  });
}

/* ------------------------------- 10. світлова пляма за курсором - */
function initCursorGlow() {
  const glow = $("#cursorGlow");
  if (!glow) return;
  if (reduceMotion.matches) return;
  if (!window.matchMedia("(pointer: fine)").matches) return;

  let x = window.innerWidth / 2;
  let y = window.innerHeight / 2;
  let tx = x;
  let ty = y;
  let active = false;

  window.addEventListener(
    "pointermove",
    (event) => {
      tx = event.clientX;
      ty = event.clientY;
      if (!active) {
        active = true;
        glow.classList.add("is-on");
      }
    },
    { passive: true }
  );

  const loop = () => {
    x += (tx - x) * 0.12;
    y += (ty - y) * 0.12;
    glow.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}

/* --------------------------------------- 11. пасхалка ----------- */
function initEasterEgg() {
  const CODE = [
    "ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown",
    "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"
  ];
  let index = 0;
  let busy = false;

  const fire = () => {
    if (busy) return;
    busy = true;
    document.body.classList.add("glitch");
    showToast("vibe overload ✦");

    setTimeout(() => {
      document.body.classList.remove("glitch");
      busy = false;
    }, 1600);
  };

  window.addEventListener("keydown", (event) => {
    const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
    if (key === CODE[index]) {
      index += 1;
      if (index === CODE.length) {
        index = 0;
        fire();
      }
      return;
    }
    index = key === CODE[0] ? 1 : 0;
  });

  // на телефоні Konami не набрати — хай буде потрійний клік по ніку
  const name = document.querySelector("h1");
  if (name) {
    let clicks = 0;
    let timer;
    name.addEventListener("click", () => {
      clicks += 1;
      clearTimeout(timer);
      timer = setTimeout(() => (clicks = 0), 700);
      if (clicks >= 3) {
        clicks = 0;
        fire();
      }
    });
  }
}

/* --------------------------------------- 12. аналітика ---------- */
function initAnalytics() {
  const { plausibleDomain, goatcounter } = CONFIG.analytics || {};
  const isHttp = location.protocol === "http:" || location.protocol === "https:";
  if (!isHttp) return; // локально з file:// сенсу немає

  if (plausibleDomain) {
    const script = document.createElement("script");
    script.defer = true;
    script.src = "https://plausible.io/js/script.js";
    script.dataset.domain = plausibleDomain;
    document.head.appendChild(script);
    return;
  }

  if (goatcounter) {
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://gc.zgo.at/count.js";
    script.dataset.goatcounter = `https://${goatcounter}.goatcounter.com/count`;
    document.head.appendChild(script);
  }
}

/* ---------------------------------- 12.4 бейдж Netlify --------- */
/* Netlify інколи підсовує плашку «Powered by Netlify» (drawer для власника
   сайту або бейдж drag&drop-деплою). Ховаємо її, якщо вона з'явилась у DOM. */
function initNetlifyBadgeCleaner() {
  const selectors = [
    "#netlify-badge",
    ".netlify-badge",
    "[data-netlify-badge]",
    'iframe[src*="netlify.com"]',
    'iframe[src*="netlify.app"]',
  ];

  const hide = () => {
    document.querySelectorAll(selectors.join(",")).forEach((el) => {
      el.style.setProperty("display", "none", "important");
    });

    document.querySelectorAll("a, div, iframe, button").forEach((el) => {
      const text = (el.textContent || "").trim().toLowerCase();
      if (text === "powered by netlify" || text === "deploy with netlify") {
        el.style.setProperty("display", "none", "important");
      }
    });
  };

  hide();

  // Netlify може додати бейдж пізніше — стежимо за DOM
  const observer = new MutationObserver(hide);
  observer.observe(document.body, { childList: true, subtree: true });
}


/* --------------------------- 12.5b індикатор офлайну ----------- */
function initNetBadge() {
  const badge = $("#netBadge");
  if (!badge) return;

  const render = () => {
    const online = navigator.onLine !== false;
    badge.hidden = online;

    // без мережі банер встановлення недоречний
    if (!online) {
      const install = document.getElementById("installBanner");
      if (install) install.hidden = true;
    }
  };

  render();
  window.addEventListener("online", () => {
    render();
    showToast(t("backOnline"));
  });
  window.addEventListener("offline", render);
}

/* ---------------------- 12.6 тихий офлайн-кеш ------------------- */
/* Ніяких кнопок: при кожному візиті сайт сам докладає в кеш те,
   чого ще немає. Так офлайн працює навіть якщо сервіс-воркер
   з якоїсь причини не встиг усе закешувати. */
function initOfflineWarm() {
  if (!("caches" in window)) return;
  if (location.protocol !== "http:" && location.protocol !== "https:") return;

  const CORE = [
    "./",
    "./index.html",
    "./offline.html",
    "./styles.css",
    "./script.js",
    "./avatar.jpg",
    "./manifest.webmanifest",
    "./favicon.ico",
    "./favicon-32.png",
    "./icon-192.png",
    "./icon-512.png",
    "./apple-touch-icon.png",
    "./og-image.png",
    "./repos.json",
  ];

  const warm = async () => {
    try {
      const cache = await caches.open("extremeowen-manual");

      await Promise.allSettled(
        CORE.map(async (url) => {
          const hit = await cache.match(url);
          if (hit) return null;
          return cache.add(url).catch(() => null);
        })
      );
    } catch (e) {
      /* приватний режим або квота — просто без офлайну */
    }
  };

  if ("requestIdleCallback" in window) {
    window.requestIdleCallback(warm, { timeout: 4000 });
  } else {
    setTimeout(warm, 2500);
  }
}

/* ---------------------------------- 12.7 друк CV у PDF ---------- */
function initCvPrint() {
  const button = $("#cvPrint");
  if (!button) return;
  button.addEventListener("click", () => window.print());
}

/* ---------------------------------- 12.5 поділитися сайтом ----- */
function initShare() {
  const button = $("#shareBtn");
  if (!button) return;

  const shareUrl = () => location.origin + location.pathname;

  button.addEventListener("click", async () => {
    const data = {
      title: t("shareTitle"),
      text: t("shareText"),
      url: shareUrl(),
    };

    if (navigator.share) {
      try {
        await navigator.share(data);
        return;
      } catch (error) {
        if (error && error.name === "AbortError") return; // користувач передумав
      }
    }

    await copyToClipboard(data.url);
  });
}

/* ---------------------------------- 12.6 «є нова версія» ------- */
function watchServiceWorkerUpdates(registration) {
  const showUpdate = () => {
    if (!registration.waiting || !navigator.serviceWorker.controller) return;
    showToast(t("updateReady"), {
      label: t("updateAction"),
      onClick: () => {
        registration.waiting.postMessage("SKIP_WAITING");
      },
    });
  };

  showUpdate();

  registration.addEventListener("updatefound", () => {
    const installing = registration.installing;
    if (!installing) return;
    installing.addEventListener("statechange", () => {
      if (installing.state === "installed") showUpdate();
    });
  });

  // перезавантажуємо лише коли оновлення замінює вже активний воркер,
  // а не при першій установці (інакше сторінка блимає й губить дії користувача)
  const hadController = Boolean(navigator.serviceWorker.controller);
  let reloading = false;

  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (!hadController) return;
    if (reloading) return;
    reloading = true;
    location.reload();
  });
}

/* --------------------------------------- 13. PWA (офлайн) ------- */
function initServiceWorker() {
  if (!("serviceWorker" in navigator)) return;
  if (location.protocol !== "http:" && location.protocol !== "https:") return; // file:// не підтримує

  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("sw.js")
      .then((registration) => {
        watchServiceWorkerUpdates(registration);
        // раз на годину перевіряємо, чи не вийшла нова версія
        setInterval(() => registration.update().catch(() => {}), 60 * 60 * 1000);
      })
      .catch(() => {
        /* якщо не вдалось — сайт просто працює як звичайна сторінка */
      });
  });
}

/* ------------------------------- 12.7b оверлеї, довідка -------- */
let lastFocused = null;

function overlayFocusables(root) {
  return [...root.querySelectorAll('a[href], button:not([disabled]), input:not([type="hidden"]), textarea, [tabindex]:not([tabindex="-1"])')]
    .filter((el) => el.offsetParent !== null);
}

function initOverlayKeys() {
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Tab") return;

    const open = ["#projectModal", "#help", "#game", "#palette"]
      .map((sel) => $(sel))
      .filter((el) => el && !el.hidden)
      .pop();
    if (!open) return;

    const items = overlayFocusables(open);
    if (!items.length) return;

    const first = items[0];
    const last = items[items.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });
}

function initProjectsUi() {
  renderFilters();
  renderProjects();
  loadRepoStats();

  const modal = $("#projectModal");
  if (modal) {
    modal.addEventListener("click", (event) => {
      if (event.target.hasAttribute("data-modal-close")) closeProjectModal();
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal && !modal.hidden) closeProjectModal();
  });
}

function initHelp() {
  const help = $("#help");
  if (!help) return;

  const open = () => {
    help.hidden = false;
    document.body.style.overflow = "hidden";
    const close = help.querySelector(".modal-close");
    if (close) close.focus();
  };

  const close = () => {
    help.hidden = true;
    document.body.style.overflow = "";
  };

  help.addEventListener("click", (event) => {
    if (event.target.hasAttribute("data-help-close")) close();
  });

  document.addEventListener("keydown", (event) => {
    const tag = (event.target.tagName || "").toLowerCase();
    const typing = tag === "input" || tag === "textarea";

    if (event.key === "Escape" && !help.hidden) close();

    if (event.key === "?" && !typing && help.hidden) {
      event.preventDefault();
      open();
    }

    if (event.key.toLowerCase() === "g" && !typing && help.hidden) {
      const gameLink = $("#gameLink");
      const game = $("#game");
      if (gameLink && game && game.hidden) {
        event.preventDefault();
        gameLink.click();
      }
    }
  });
}

function initInstallPrompt() {
  const banner = $("#installBanner");
  if (!banner) return;

  let deferred = null;
  let dismissed = false;
  try {
    dismissed = localStorage.getItem("installDismissed") === "1";
  } catch (e) {}

  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    deferred = event;
    if (!dismissed) banner.hidden = false;
  });

  const yes = $("#installYes");
  if (yes) {
    yes.addEventListener("click", async () => {
      banner.hidden = true;
      if (!deferred) return;
      deferred.prompt();
      await deferred.userChoice.catch(() => {});
      deferred = null;
    });
  }

  const no = $("#installNo");
  if (no) {
    no.addEventListener("click", () => {
      banner.hidden = true;
      dismissed = true;
      try {
        localStorage.setItem("installDismissed", "1");
      } catch (e) {}
    });
  }

  window.addEventListener("appinstalled", () => {
    banner.hidden = true;
  });
}

/* ---------------------------------- 12.8 міні-гра -------------- */
/* легка вібрація на телефоні (desktop ігнорує) */
function buzz(ms) {
  try {
    if (navigator.vibrate) navigator.vibrate(ms);
  } catch (e) {}
}

function initGameLegacy() {
  const root = $("#game");
  const canvas = $("#gameCanvas");
  const link = $("#gameLink");
  const startBtn = $("#gameStart");
  if (!root || !canvas || !link || !startBtn) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const W = 720;
  const H = 480;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  ctx.scale(dpr, dpr);

  const STORE = "vibeCatcherLegacy";

  let state = "idle"; // idle | run | over
  let score = 0;
  let lives = 3;
  let items = [];
  let speed = 150;
  let spawnAcc = 0;
  let playerX = W / 2;
  let targetX = W / 2;
  let last = 0;
  let raf = 0;

  let best = 0;
  try {
    best = Number(localStorage.getItem(STORE) || 0) || 0;
  } catch (e) {}

  const palette = () => {
    const dark = document.documentElement.dataset.theme === "dark";
    return {
      text: dark ? "rgba(245,245,247,.92)" : "rgba(11,11,15,.9)",
      muted: dark ? "rgba(245,245,247,.5)" : "rgba(11,11,15,.45)",
      good: dark ? "#5aa7ff" : "#0071e3",
      bug: "#ff5c5c",
      player: dark ? "rgba(255,255,255,.92)" : "rgba(11,11,15,.85)",
      accent: dark ? "#a78bfa" : "#7b61ff",
    };
  };

  function reset() {
    score = 0;
    lives = 3;
    items = [];
    speed = 150;
    spawnAcc = 0;
    playerX = W / 2;
    targetX = W / 2;
  }

  function start() {
    reset();
    state = "run";
    startBtn.hidden = true;
    last = performance.now();
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(loop);
  }

  function finish() {
    state = "over";
    if (score > best) {
      best = score;
      try {
        localStorage.setItem(STORE, String(best));
      } catch (e) {}
    }
    startBtn.hidden = false;
    startBtn.textContent = t("gameRestart");
    draw();
  }

  function spawn() {
    const bug = Math.random() < 0.3;
    items.push({
      x: 46 + Math.random() * (W - 92),
      y: -24,
      r: bug ? 12 : 9,
      vy: speed * (0.8 + Math.random() * 0.55),
      bug,
    });
  }

  function draw() {
    const c = palette();
    ctx.clearRect(0, 0, W, H);

    // «земля»
    ctx.fillStyle = c.muted;
    ctx.globalAlpha = 0.18;
    ctx.fillRect(0, H - 12, W, 1);
    ctx.globalAlpha = 1;

    // предмети
    items.forEach((item) => {
      ctx.beginPath();
      ctx.arc(item.x, item.y, item.r, 0, Math.PI * 2);
      ctx.fillStyle = item.bug ? c.bug : c.good;
      ctx.shadowColor = item.bug ? c.bug : c.accent;
      ctx.shadowBlur = 16;
      ctx.fill();
      ctx.shadowBlur = 0;
    });

    // платформа
    const pw = 118;
    const ph = 12;
    const px = Math.max(0, Math.min(W - pw, playerX - pw / 2));
    const py = H - 40;
    const grad = ctx.createLinearGradient(px, 0, px + pw, 0);
    grad.addColorStop(0, c.good);
    grad.addColorStop(1, c.accent);
    ctx.fillStyle = grad;
    const r = ph / 2;
    ctx.beginPath();
    ctx.moveTo(px + r, py);
    ctx.arcTo(px + pw, py, px + pw, py + ph, r);
    ctx.arcTo(px + pw, py + ph, px, py + ph, r);
    ctx.arcTo(px, py + ph, px, py, r);
    ctx.arcTo(px, py, px + pw, py, r);
    ctx.closePath();
    ctx.fill();

    // HUD
    ctx.font = "600 20px -apple-system, Segoe UI, sans-serif";
    ctx.textAlign = "left";
    ctx.fillStyle = c.text;
    ctx.fillText(String(score), 20, 36);

    ctx.font = "500 13px -apple-system, Segoe UI, sans-serif";
    ctx.fillStyle = c.muted;
    ctx.fillText(`${t("gameBest")} ${best}`, 20, 56);

    ctx.textAlign = "right";
    ctx.font = "600 16px -apple-system, Segoe UI, sans-serif";
    ctx.fillStyle = c.bug;
    ctx.fillText("●".repeat(Math.max(0, lives)), W - 20, 34);

    if (state !== "run") {
      ctx.textAlign = "center";
      ctx.fillStyle = c.text;
      ctx.font = "600 26px -apple-system, Segoe UI, sans-serif";
      ctx.fillText(state === "over" ? t("gameOver") : t("gameIdle"), W / 2, H / 2 - 6);

      if (state === "over") {
        ctx.fillStyle = c.muted;
        ctx.font = "500 16px -apple-system, Segoe UI, sans-serif";
        ctx.fillText(`${t("gameScore")} ${score} · ${t("gameBest")} ${best}`, W / 2, H / 2 + 26);
      }
    }
  }

  function step(now) {
    const dt = Math.min(48, now - last) / 1000;
    last = now;

    playerX += (targetX - playerX) * Math.min(1, dt * 14);

    spawnAcc += dt;
    const interval = Math.max(0.34, 0.72 - score * 0.012);
    if (spawnAcc > interval) {
      spawnAcc = 0;
      spawn();
      speed = Math.min(420, speed + 6);
    }

    const pw = 118;
    const py = H - 40;

    items = items.filter((item) => {
      item.y += item.vy * dt;

      const caught = item.y + item.r >= py && item.y - item.r <= py + 12 && Math.abs(item.x - playerX) < pw / 2 + item.r;
      if (caught) {
        if (item.bug) {
          lives -= 1;
          buzz(70);
          if (lives <= 0) finish();
        } else {
          score += 1;
          buzz(12);
        }
        return false;
      }

      return item.y < H + 40;
    });
  }

  function loop(now) {
    if (state !== "run") return;
    step(now);
    draw();
    raf = requestAnimationFrame(loop);
  }

  const pointTo = (clientX) => {
    const rect = canvas.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * W;
    targetX = Math.max(0, Math.min(W, x));
  };

  canvas.addEventListener("pointermove", (event) => pointTo(event.clientX));
  canvas.addEventListener("pointerdown", (event) => {
    pointTo(event.clientX);
    if (state !== "run") start();
  });

  window.addEventListener("keydown", (event) => {
    if (root.hidden) return;
    const step = 40;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      targetX = Math.max(0, targetX - step);
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      targetX = Math.min(W, targetX + step);
    }
    if (event.key === " " && state !== "run") {
      event.preventDefault();
      start();
    }
  });

  const open = () => {
    root.hidden = false;
    document.body.style.overflow = "hidden";
    if (state !== "run") {
      state = "idle";
      draw();
    }
  };

  const close = () => {
    root.hidden = true;
    document.body.style.overflow = "";
    state = "idle";
    cancelAnimationFrame(raf);
  };

  link.addEventListener("click", open);
  root.addEventListener("click", (event) => {
    if (event.target.hasAttribute("data-game-close")) close();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !root.hidden) close();
  });
  startBtn.addEventListener("click", start);

  draw();

  // запуск гри з посилання ?play=1 (кнопка на 404-сторінці)
  if (new URLSearchParams(location.search).has("play")) {
    try {
      history.replaceState(null, "", location.pathname);
    } catch (e) {}
    setTimeout(open, 250);
  }
}

function initGame() {
  const root = $("#game");
  const canvas = $("#gameCanvas");
  const link = $("#gameLink");
  const startBtn = $("#gameStart");
  if (!root || !canvas || !link || !startBtn) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const W = 720;
  const H = 480;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  ctx.scale(dpr, dpr);

  const STORE = "vibePongBest";
  const WIN_SCORE = 5;
  const PADDLE_W = 132;
  const PADDLE_H = 12;
  const PADDLE_Y = H - 34;
  const AI_Y = 24;
  const BALL_R = 9;
  let state = "idle";
  let score = 0;
  let aiScore = 0;
  let playerX = W / 2;
  let targetX = W / 2;
  let aiX = W / 2;
  let ball = { x: W / 2, y: H / 2, vx: 230, vy: 230 };
  let trail = [];
  let last = 0;
  let raf = 0;
  let best = 0;

  try {
    best = Number(localStorage.getItem(STORE) || 0) || 0;
  } catch (e) {}

  const palette = () => {
    const dark = document.documentElement.dataset.theme === "dark";
    return {
      text: dark ? "rgba(245,245,247,.92)" : "rgba(11,11,15,.9)",
      muted: dark ? "rgba(245,245,247,.5)" : "rgba(11,11,15,.45)",
      good: dark ? "#5aa7ff" : "#0071e3",
      accent: dark ? "#a78bfa" : "#7b61ff",
    };
  };
  const clampPaddle = (x) => Math.max(PADDLE_W / 2, Math.min(W - PADDLE_W / 2, x));

  function serve(direction) {
    const angle = Math.random() * 0.9 - 0.45;
    const speed = 250;
    ball = { x: W / 2, y: H / 2, vx: Math.sin(angle) * speed, vy: direction * Math.cos(angle) * speed };
    trail = [];
  }

  function reset() {
    score = 0;
    aiScore = 0;
    playerX = W / 2;
    targetX = W / 2;
    aiX = W / 2;
    serve(Math.random() > 0.5 ? 1 : -1);
  }

  function start() {
    reset();
    state = "run";
    startBtn.hidden = true;
    last = performance.now();
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(loop);
  }

  function finish() {
    state = "over";
    if (score > best) {
      best = score;
      try {
        localStorage.setItem(STORE, String(best));
      } catch (e) {}
    }
    startBtn.hidden = false;
    startBtn.textContent = t("gameRestart");
    draw();
  }

  function roundedRect(x, y, width, height, radius) {
    const r = Math.min(radius, width / 2, height / 2);
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + width, y, x + width, y + height, r);
    ctx.arcTo(x + width, y + height, x, y + height, r);
    ctx.arcTo(x, y + height, x, y, r);
    ctx.arcTo(x, y, x + width, y, r);
    ctx.closePath();
  }

  function draw() {
    const c = palette();
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = c.muted;
    ctx.globalAlpha = 0.22;
    for (let y = 0; y < H; y += 18) ctx.fillRect(W / 2 - 1, y, 2, 8);
    ctx.globalAlpha = 1;

    trail.forEach((point, index) => {
      ctx.beginPath();
      ctx.arc(point.x, point.y, BALL_R * (index / trail.length) * 0.8, 0, Math.PI * 2);
      ctx.fillStyle = c.accent;
      ctx.globalAlpha = index / trail.length * 0.35;
      ctx.fill();
    });
    ctx.globalAlpha = 1;

    const drawPaddle = (center, y, colors) => {
      const px = center - PADDLE_W / 2;
      const grad = ctx.createLinearGradient(px, 0, px + PADDLE_W, 0);
      grad.addColorStop(0, colors[0]);
      grad.addColorStop(1, colors[1]);
      ctx.fillStyle = grad;
      roundedRect(px, y, PADDLE_W, PADDLE_H, PADDLE_H / 2);
      ctx.fill();
    };
    drawPaddle(aiX, AI_Y, [c.muted, c.accent]);
    drawPaddle(playerX, PADDLE_Y, [c.good, c.accent]);

    ctx.beginPath();
    ctx.arc(ball.x, ball.y, BALL_R, 0, Math.PI * 2);
    ctx.fillStyle = c.good;
    ctx.shadowColor = c.good;
    ctx.shadowBlur = 18;
    ctx.fill();
    ctx.shadowBlur = 0;

    ctx.textAlign = "center";
    ctx.fillStyle = c.text;
    ctx.font = "600 20px -apple-system, Segoe UI, sans-serif";
    ctx.fillText(`${score}  :  ${aiScore}`, W / 2, H / 2 - 18);
    ctx.font = "500 12px -apple-system, Segoe UI, sans-serif";
    ctx.fillStyle = c.muted;
    ctx.fillText(`${t("gameYou")} · ${t("gameAi")}`, W / 2, H / 2 + 5);
    ctx.textAlign = "left";
    ctx.font = "500 13px -apple-system, Segoe UI, sans-serif";
    ctx.fillText(`${t("gameBest")} ${best}`, 20, H - 18);

    if (state !== "run") {
      ctx.textAlign = "center";
      ctx.fillStyle = c.text;
      ctx.font = "600 26px -apple-system, Segoe UI, sans-serif";
      ctx.fillText(state === "over" ? (score >= WIN_SCORE ? t("gameWin") : t("gameLose")) : t("gameIdle"), W / 2, H / 2 - 56);
      if (state === "over") {
        ctx.fillStyle = c.muted;
        ctx.font = "500 16px -apple-system, Segoe UI, sans-serif";
        ctx.fillText(`${score} : ${aiScore} · ${t("gameBest")} ${best}`, W / 2, H / 2 + 38);
      }
    }
  }

  function hitPaddle(center, y, direction) {
    const withinX = Math.abs(ball.x - center) <= PADDLE_W / 2 + BALL_R;
    const crossed = direction > 0
      ? ball.y + BALL_R >= y && ball.y - ball.vy * 0.016 <= y + PADDLE_H
      : ball.y - BALL_R <= y + PADDLE_H && ball.y - ball.vy * 0.016 >= y;
    return withinX && crossed;
  }

  function scorePoint(forPlayer) {
    if (forPlayer) score += 1;
    else aiScore += 1;
    buzz(forPlayer ? 12 : 70);
    if (score >= WIN_SCORE || aiScore >= WIN_SCORE) {
      finish();
      return;
    }
    serve(forPlayer ? -1 : 1);
  }

  function step(now) {
    const dt = Math.min(48, now - last) / 1000;
    last = now;
    playerX += (targetX - playerX) * Math.min(1, dt * 14);
    playerX = clampPaddle(playerX);
    aiX += (ball.x - aiX) * Math.min(1, dt * (2.8 + Math.min(2, aiScore * 0.18)));
    aiX = clampPaddle(aiX);

    trail.push({ x: ball.x, y: ball.y });
    if (trail.length > 10) trail.shift();
    ball.x += ball.vx * dt;
    ball.y += ball.vy * dt;
    if (ball.x - BALL_R <= 0 || ball.x + BALL_R >= W) {
      ball.x = Math.max(BALL_R, Math.min(W - BALL_R, ball.x));
      ball.vx *= -1;
      buzz(8);
    }

    const playerHit = ball.vy > 0 && ball.y + BALL_R >= PADDLE_Y
      && ball.y - ball.vy * dt <= PADDLE_Y + PADDLE_H
      && Math.abs(ball.x - playerX) <= PADDLE_W / 2 + BALL_R;
    const aiHit = ball.vy < 0 && ball.y - BALL_R <= AI_Y + PADDLE_H
      && ball.y - ball.vy * dt >= AI_Y
      && Math.abs(ball.x - aiX) <= PADDLE_W / 2 + BALL_R;
    if (playerHit) {
      ball.y = PADDLE_Y - BALL_R;
      ball.vy = -Math.abs(ball.vy) * 1.04;
      ball.vx += (ball.x - playerX) * 2.2;
      buzz(12);
    } else if (aiHit) {
      ball.y = AI_Y + PADDLE_H + BALL_R;
      ball.vy = Math.abs(ball.vy) * 1.04;
      ball.vx += (ball.x - aiX) * 1.4;
      buzz(8);
    }

    const speed = Math.hypot(ball.vx, ball.vy);
    if (speed > 520) {
      ball.vx = ball.vx / speed * 520;
      ball.vy = ball.vy / speed * 520;
    }
    if (ball.y < -BALL_R) scorePoint(true);
    if (ball.y > H + BALL_R) scorePoint(false);
  }

  function loop(now) {
    if (state !== "run") return;
    step(now);
    draw();
    raf = requestAnimationFrame(loop);
  }

  const pointTo = (clientX) => {
    const rect = canvas.getBoundingClientRect();
    targetX = clampPaddle(((clientX - rect.left) / rect.width) * W);
  };
  canvas.addEventListener("pointermove", (event) => pointTo(event.clientX));
  canvas.addEventListener("pointerdown", (event) => {
    pointTo(event.clientX);
    if (state !== "run") start();
  });
  window.addEventListener("keydown", (event) => {
    if (root.hidden) return;
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      targetX = clampPaddle(targetX + (event.key === "ArrowLeft" ? -48 : 48));
    }
    if (event.key === " " && state !== "run") {
      event.preventDefault();
      start();
    }
  });

  const open = () => {
    root.hidden = false;
    document.body.style.overflow = "hidden";
    if (state !== "run") {
      state = "idle";
      startBtn.textContent = t("gameStart");
      draw();
    }
  };
  const close = () => {
    root.hidden = true;
    document.body.style.overflow = "";
    state = "idle";
    cancelAnimationFrame(raf);
  };
  link.addEventListener("click", open);
  root.addEventListener("click", (event) => {
    if (event.target.hasAttribute("data-game-close")) close();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !root.hidden) close();
  });
  startBtn.addEventListener("click", start);
  draw();

  if (new URLSearchParams(location.search).has("play")) {
    try {
      history.replaceState(null, "", location.pathname);
    } catch (e) {}
    setTimeout(open, 250);
  }
}

/* ---------------------------------- 12.9 конфеті -------------- */
function celebrate() {
  if (reduceMotion.matches) return;

  const colors = ["#0071e3", "#7b61ff", "#5aa7ff", "#a78bfa", "#34c759"];
  const total = 48;

  for (let i = 0; i < total; i += 1) {
    const piece = document.createElement("span");
    piece.className = "confetti";
    piece.style.left = `${Math.random() * 100}vw`;
    piece.style.background = colors[i % colors.length];
    piece.style.animationDuration = `${1.1 + Math.random() * 1.1}s`;
    piece.style.animationDelay = `${Math.random() * 0.25}s`;
    piece.style.transform = `rotate(${Math.random() * 360}deg)`;
    document.body.appendChild(piece);

    setTimeout(() => piece.remove(), 2600);
  }
}

/* ------------------------------------------- старт -------------- */
$("#year").textContent = new Date().getFullYear();
document.querySelector("h1").textContent = CONFIG.name;
initLinks();
initAvatar();
initParticles();
initTabs();
initSwipe();
initPalette();
initContact();
initShare();
initCvPrint();
initOfflineWarm();
initNetBadge();
initGame();
initProjectsUi();
initHelp();
initInstallPrompt();
initOverlayKeys();
initBackToTop();
initCursorGlow();
initEasterEgg();
initAnalytics();
initNetlifyBadgeCleaner();
initServiceWorker();
applyLanguage(lang);



































