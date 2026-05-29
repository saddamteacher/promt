import React, { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Keyboard, Mousewheel } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';

const lessons = [
  {
    id: 1,
    title_uz: "Sun’iy intellekt nima?",
    title_ru: "Что такое ИИ?",
    desc_uz: "Sun'iy intellekt va neyron tarmoqlar olamiga chuqur kirish. Katta til modellari (LLM) qanday ishlashi, tokenlar tizimi, kontekst oynasi (Context Window) va parametrlarning asosiy ishlash prinsiplarini tahlil qilamiz.",
    desc_ru: "Глубокое погружение в мир искусственного интеллекта и нейросетей. Подробно разбираем принципы работы больших языковых моделей (LLM), систему токенов, контекстное окно (Context Window) и ключевую роль параметров в генерации.",
    tools: ["OpenAI", "Claude", "LLM"]
  },
  {
    id: 2,
    title_uz: "Vibe coding falsafasi",
    title_ru: "Философия Vibe coding",
    desc_uz: "Vibe coding metodologiyasining mohiyati. Dasturchining 'AI Direktori' (AI Director) roli, loyihani boshqarish etikasi va kodning har bir satrini yozmasdan g'oyalarni real loyihalarga aylantirish san'ati.",
    desc_ru: "Суть методологии Vibe coding. Роль разработчика как 'AI-директора' (AI Director) новой эпохи, этика управления проектами и искусство превращения идей в реальные проекты без ручного написания каждой строчки кода.",
    tools: ["Cursor", "AI Agent", "Vibe"]
  },
  {
    id: 3,
    title_uz: "Prompt nima?",
    title_ru: "Что такое промпт?",
    desc_uz: "Natijani to'g'ridan-to'g'ri belgilovchi prompt injeneriyasi. Yaxshi va yomon promptlar farqi, AI modellariga aniq, o'lchanadigan va kutilgan natijaga olib boruvchi mukammal va professional yo'riqnomalar yozish qoidalari.",
    desc_ru: "Промпт-инжиниринг как определяющий фактор результата. Разница между хорошими и плохими запросами, правила составления точных, измеримых и ориентированных на результат инструкций для ИИ.",
    tools: ["ChatGPT", "Claude 3.5", "Prompt"]
  },
  {
    id: 4,
    title_uz: "Persona va rol berish",
    title_ru: "Техника ролей и персон",
    desc_uz: "AI modellariga rollar va shaxsiyatlar yuklash. AI'ga 'sen senior full-stack dasturchisan' yoki 'tajribali xavfsizlik mutaxassisisan' kabi rollarni berish orqali olinadigan javoblar sifati va chuqurligini keskin oshirish texnikasi.",
    desc_ru: "Назначение ролей и персон ИИ-моделям. Техники присвоения ролей вроде 'ты senior full-stack разработчик' или 'опытный эксперт по безопасности' для резкого повышения качества и глубины ответов.",
    tools: ["System Role", "Persona", "OpenAI"]
  },
  {
    id: 5,
    title_uz: "Formatlash va chiqish strukturasi",
    title_ru: "Форматирование и структура вывода",
    desc_uz: "AI javoblarini boshqarish va formatlash. Tayyor natijalarni to'g'ridan-to'g'ri veb-ilova yoki dasturda ishlatish uchun JSON, Markdown jadvallari yoki maxsus kod bloklari ko'rinishida olish usullarini o'rganamiz.",
    desc_ru: "Управление форматированием ответов ИИ. Способы получения результатов в структурированном виде (JSON, Markdown-таблицы или блоки кода) для прямой интеграции и применения в ваших приложениях.",
    tools: ["JSON", "Markdown", "XML"]
  },
  {
    id: 6,
    title_uz: "Zanjirli fikrlash (Chain-of-Thought)",
    title_ru: "Цепочка рассуждений",
    desc_uz: "Murakkab mantiqiy muammolarni qadam-baqadam yechish. AI modellariga muammoni darhol hal qilmasdan, avval uning mantiqiy bosqichlarini tahlil qilishni o'rgatuvchi 'Chain-of-Thought' texnikasi va uning amaliy ahamiyati.",
    desc_ru: "Пошаговое решение сложных задач. Техника 'Chain-of-Thought' (цепочка рассуждений), заставляющая ИИ сначала логически проанализировать шаги решения перед выдачей итогового ответа.",
    tools: ["Reasoning", "Logic", "CoT"]
  },
  {
    id: 7,
    title_uz: "Few-shot prompting",
    title_ru: "Few-shot prompting",
    desc_uz: "Misollar yordamida o'rgatish texnikasi. AI modeliga bir nechta kutilgan namunalarni ko'rsatish orqali kerakli uslub, ohang va aniq murakkab tuzilishda javob olishni kafolatlovchi amaliy prompt yondashuvi.",
    desc_ru: "Обучение модели на примерах. Практический подход, при котором ИИ предоставляется несколько образцов входных и выходных данных для точного соблюдения нужного стиля, тональности и структуры ответов.",
    tools: ["Few-Shot", "Context", "Examples"]
  },
  {
    id: 8,
    title_uz: "Prompt zanjirlari",
    title_ru: "Цепочки промптов",
    desc_uz: "Katta va murakkab vazifalarni zanjirga ulash. Murakkab loyihalarni kichik va boshqariladigan bosqichlarga bo'lib, har bir qadamdagi AI javobini keyingi bosqich uchun kirish ma'lumoti sifatida ishlatish strategiyasi.",
    desc_ru: "Объединение сложных задач в цепочки промптов. Разделение масштабного процесса на этапы, где результат предыдущего ответа ИИ передается в качестве контекста для следующего шага.",
    tools: ["Pipeline", "Workflows", "Claude"]
  },
  {
    id: 9,
    title_uz: "Meta-promptlar",
    title_ru: "Мета-промпты",
    desc_uz: "Prompt yozuvchi promptlar yaratish. Sun'iy intellektdan o'zi uchun eng mukammal va samarali prompt yo'riqnomalarini ishlab chiqishda foydalanish hamda tizimli shablonlar yaratish texnikasi va prinsiplari.",
    desc_ru: "Создание промптов для написания промптов. Использование искусственного интеллекта для генерации идеальных и высокоэффективных инструкций для самого себя и создания системных шаблонов.",
    tools: ["MetaPrompt", "AI Template", "GPT"]
  },
  {
    id: 10,
    title_uz: "Prompt optimizatsiyasi",
    title_ru: "Оптимизация промптов",
    desc_uz: "Tokenlarni tejash va samaradorlik. Prompt tarkibidagi ortiqcha so'zlarni qisqartirish, kontekst hajmini optimallashtirish va minimal token sarfi bilan eng yuqori aniqlikdagi javoblarni olish usullari.",
    desc_ru: "Экономия токенов и повышение эффективности. Сокращение лишних слов в запросах, оптимизация объема контекста и методы получения максимально точных ответов при минимальных затратах токенов.",
    tools: ["Tokens", "Optimizer", "Parser"]
  },
  {
    id: 11,
    title_uz: "Kontekst injeneriyasi",
    title_ru: "Контекстная инженерия",
    desc_uz: "Katta loyihalarda uzoq muddatli xotirani boshqarish. Promptlar ichida kontekst to'lishining oldini olish, RAG (Retrieval-Augmented Generation) asoslari va AI'ga faqat kerakli ma'lumotlarni uzatish texnikasi.",
    desc_ru: "Управление долгосрочной памятью в масштабных проектах. Предотвращение переполнения контекста, основы технологии RAG (Retrieval-Augmented Generation) и методы передачи ИИ только нужных данных.",
    tools: ["RAG", "VectorDB", "Pinecone"]
  },
  {
    id: 12,
    title_uz: "Multimodal prompting",
    title_ru: "Мультимодальные промпты",
    desc_uz: "Matn, rasm, audio va videoni birlashtirish. Multimodal modellar imkoniyatlaridan foydalanib, dizayn maketlarini kodga o'tkazish, audio yozuvlarni tahlil qilish va video kontentlarni qayta ishlash.",
    desc_ru: "Объединение текста, изображений, аудио и видео. Использование мультимодальных моделей для превращения дизайн-макетов в код, анализа аудиозаписей и обработки видеоконтента.",
    tools: ["GPT-4o", "Vision AI", "Media"]
  },
  {
    id: 13,
    title_uz: "AI kod muhitlari",
    title_ru: "AI-среды разработки",
    desc_uz: "Zamonaviy AI kod muhitlari tahlili. Cursor, Windsurf, GitHub Copilot va boshqa aqlli muhitlar, ularning o'ziga xos afzalliklari va vibe coding falsafasiga eng mos keladigan asbobni tanlash yo'riqnomasi.",
    desc_ru: "Анализ современных сред разработки с ИИ. Cursor, Windsurf, GitHub Copilot и другие умные IDE, их уникальные преимущества и руководство по выбору лучшего инструмента для vibe coding.",
    tools: ["Cursor", "Windsurf", "Copilot"]
  },
  {
    id: 14,
    title_uz: "Talablar spetsifikatsiyasi",
    title_ru: "Спецификация требований",
    desc_uz: "Mukammal texnik topshiriq (PRD/Specification) tayyorlash. AI modeliga Product Manager rolini berib, dastur g'oyasidan to'liq va mukammal texnik shartlarni yozdirib olish san'ati.",
    desc_ru: "Составление идеального технического задания (ТЗ/PRD). Использование ИИ в роли продакт-менеджера для генерации полных и детальных спецификаций и требований к будущему продукту.",
    tools: ["PRD Spec", "ProductManager", "TS"]
  },
  {
    id: 15,
    title_uz: "Papka strukturasi yaratish",
    title_ru: "Создание структуры папок",
    desc_uz: "Loyiha skeletini loyihalash. Bitta suhbat doirasida butun loyihaning papkalar va fayllar ierarxiyasini professional arxitektura standartlari asosida avtomatik shakllantirish texnikasi.",
    desc_ru: "Проектирование архитектуры проекта. Создание полного скелета папок и файлов приложения за один диалог с ИИ на основе профессиональных стандартов современной разработки программного обеспечения.",
    tools: ["Architecture", "Boilerplate", "Node"]
  },
  {
    id: 16,
    title_uz: "HTML/CSS/JS yozdirish",
    title_ru: "Написание HTML/CSS/JS",
    desc_uz: "Veb-sahifalar va komponentlarni to'liq AI yordamida yozish. Landing page sahifalarini, murakkab CSS animatsiyalarini va interaktiv Javascript funksiyalarini AI yordamida noldan mukammal darajagacha generatsiya qilish.",
    desc_ru: "Генерация веб-страниц и интерактивных компонентов с помощью ИИ. Создание эффектных лендингов, сложной CSS-анимации и логики интерфейса на чистом JavaScript с нуля до продакшн-уровня.",
    tools: ["HTML5", "CSS3", "JavaScript"]
  },
  {
    id: 17,
    title_uz: "React/Next.js komponentlari",
    title_ru: "Компоненты React/Next.js",
    desc_uz: "shadcn/ui va Tailwind bilan zamonaviy UI yasash. AI ko'magida Tailwind va komponentlar to'plamlaridan foydalanib, moslashuvchan, qayta ishlatiluvchi va o'ta zamonaviy foydalanuvchi interfeyslarini (UI) qurish.",
    desc_ru: "Современная архитектура React и Shadcn/ui. Создание адаптивных, переиспользуемых и стильных компонентов пользовательского интерфейса с использованием Tailwind CSS под управлением ИИ.",
    tools: ["React", "Next.js", "Tailwind"]
  },
  {
    id: 18,
    title_uz: "UI/UX iteratsiyalari",
    title_ru: "Итерации UI/UX",
    desc_uz: "Dizaynni bosqichma-bosqich takomillashtirish. Yaratilgan interfeyslarni AI tavsiyalari yordamida ranglar palitrasi, responsive moslashuvchanlik, tipografiya va foydalanish qulayligi (UX) bo'yicha optimallashtirish.",
    desc_ru: "Пошаговое улучшение интерфейсов. Оптимизация созданных экранов с помощью рекомендаций ИИ: подбор гармоничной цветовой палитры, адаптивность под любые устройства и удобство использования (UX).",
    tools: ["Shadcn/ui", "Figma", "UX Review"]
  },
  {
    id: 19,
    title_uz: "REST API yaratish",
    title_ru: "Создание REST API",
    desc_uz: "Backend backend arxitekturasi va CRUD endpointlar. FastAPI, Node.js/Express yoki NestJS platformalarida ma'lumotlar almashinuvi uchun xavfsiz va tezkor REST API interfeyslarini AI yordamida yozdirish.",
    desc_ru: "Создание бэкенд-архитектуры и CRUD-эндпоинтов. Использование ИИ для генерации безопасных, производительных и расширяемых REST API на платформах FastAPI, Node.js/Express или NestJS.",
    tools: ["Express", "FastAPI", "REST API"]
  },
  {
    id: 20,
    title_uz: "Baza sxemasi va SQL",
    title_ru: "Схема БД и SQL",
    desc_uz: "Ma'lumotlar bazasini loyihalash. PostgreSQL, MySQL yoki MongoDB sxemalarini, jadvallararo bog'lanishlarni (relations) va murakkab SQL so'rovlarini AI yordamida tezkor generatsiya qilish usullari.",
    desc_ru: "Проектирование баз данных. Создание схем PostgreSQL, MySQL или MongoDB, проектирование связей между таблицами (relations) и автоматическая генерация сложных SQL-запросов.",
    tools: ["PostgreSQL", "MySQL", "SQL DDL"]
  },
  {
    id: 21,
    title_uz: "Auth tizimi",
    title_ru: "Система аутентификации",
    desc_uz: "Xavfsiz foydalanuvchilar tizimi. Tizimga kirish (Authentication), rollarni taqsimlash (Authorization), JWT tokenlar va parollarni xavfsiz shifrlash logikasini promptlar orqali joriy etish.",
    desc_ru: "Разработка безопасной системы авторизации. Реализация процессов входа (Authentication), разграничения прав (Authorization), работы с JWT-токенами и шифрования паролей с помощью ИИ.",
    tools: ["JWT", "Bcrypt", "Auth Shield"]
  },
  {
    id: 22,
    title_uz: "Front+Back+DB bog‘lash",
    title_ru: "Связь Front+Back+DB",
    desc_uz: "Uch qatlamli to'liq tizim integratsiyasi. Frontend interfeysini Backend API va ma'lumotlar bazasiga ulash, CORS xatoliklarini tuzatish va atrof-muhit (.env) o'zgaruvchilarini to'g'ri sozlash.",
    desc_ru: "Интеграция трех слоев приложения. Соединение клиентской части с бэкенд-сервером и базой данных, устранение проблем CORS и конфигурация переменных окружения (.env) под руководством ИИ.",
    tools: ["Fullstack", "CORS", "Env Config"]
  },
  {
    id: 23,
    title_uz: "Tashqi API integratsiyasi",
    title_ru: "Интеграция внешних API",
    desc_uz: "Uchinchi tomon xizmatlarini ulash. Telegram botlari bilan ishlash, Stripe/Payme to'lov tizimlarini o'rnatish va OpenAI/Claude kabi tashqi intellektual xizmatlarni loyihaga integratsiya qilish.",
    desc_ru: "Подключение внешних сервисов и API. Настройка Telegram-ботов, интеграция платежных шлюзов (Stripe/Payme) и встраивание языковых моделей OpenAI/Claude в ваше приложение.",
    tools: ["Telegram API", "Stripe", "OpenAI API"]
  },
  {
    id: 24,
    title_uz: "Fayl va media bilan ishlash",
    title_ru: "Работа с файлами и медиа",
    desc_uz: "Fayllarni yuklash va qayta ishlash. Rasm, audio va hujjatlarni serverga yuklash, AWS S3 yoki Cloudinary bulutli tizimlaridan foydalanish va media resurslarini siqish hamda optimallashtirish.",
    desc_ru: "Загрузка и обработка файлов. Реализация загрузки изображений и документов на сервер, интеграция с облачными сервисами AWS S3/Cloudinary и оптимизация медиа-ресурсов.",
    tools: ["Cloudinary", "AWS S3", "Multer"]
  },
  {
    id: 25,
    title_uz: "Test yozish",
    title_ru: "Написание тестов",
    desc_uz: "Dastur barqarorligini ta'minlash. Jest, Pytest yoki Playwright yordamida avtomatlashtirilgan unit va integratsion testlarni AI yordamida tezkor va to'liq yozib chiqish metodikasi.",
    desc_ru: "Обеспечение стабильности кода. Быстрая автоматическая генерация юнит-тестов и интеграционных тестов с помощью Jest, Pytest или Playwright под управлением искусственного интеллекта.",
    tools: ["Jest", "Playwright", "Unit Test"]
  },
  {
    id: 26,
    title_uz: "Xatolik va debug",
    title_ru: "Ошибки и отладка",
    desc_uz: "Xatolarni tezkor aniqlash va tuzatish. Konsol xatoliklari (logs) va stack trace ma'lumotlarini AI'ga to'g'ri berib, xatolarni tahlil qilish. Rubber Duck Debugging 2.0 yondashuvi.",
    desc_ru: "Быстрый поиск и исправление багов. Эффективная передача логов и дампов ошибок искусственному интеллекту для мгновенного анализа причин сбоя. Метод Rubber Duck Debugging 2.0.",
    tools: ["Console logs", "Debug Tool", "Stack Trace"]
  },
  {
    id: 27,
    title_uz: "Deploy qilish",
    title_ru: "Деплой",
    desc_uz: "Loyihani dunyoga taqdim etish. Vercel, Netlify, Railway yoki Docker konteynerlari yordamida loyihalarni internetga yuklash, domenlarni ulash va CI/CD avtomatik yuklash zanjirini qurish.",
    desc_ru: "Развертывание проекта в сети. Деплой приложений на Vercel, Netlify, Railway или Docker-контейнеры, подключение доменов и настройка автоматического пайплайна CI/CD.",
    tools: ["Vercel", "Railway", "Docker"]
  },
  {
    id: 28,
    title_uz: "Monitoring va loglar",
    title_ru: "Мониторинг и логи",
    desc_uz: "Ishlayotgan dasturni kuzatish. Xatoliklarni qayd etuvchi loglar yozish, server holatini tekshirib turuvchi status-check endpointlar yaratish va Sentry kabi kuzatuv tizimlarini ulash.",
    desc_ru: "Мониторинг работающего приложения. Создание систем логирования ошибок в реальном времени, написание статус-чеков состояния серверов и интеграция систем отслеживания сбоев вроде Sentry.",
    tools: ["Sentry", "Winston Logs", "StatusCheck"]
  },
  {
    id: 29,
    title_uz: "Shaxsiy AI yordamchi",
    title_ru: "Личный AI-ассистент",
    desc_uz: "Siz uchun maxsus o'rgatilgan yordamchi. Custom GPT yordamchilarni va loyiha spetsifikasiyasiga yo'naltirilgan loyiha kontekstlarini (.cursorrules) yaratish orqali AI unumdorligini 300% oshirish.",
    desc_ru: "Создание персонального ассистента. Разработка Custom GPT и контекстных правил проекта (.cursorrules), адаптированных под ваш стек для повышения производительности ИИ на 300%.",
    tools: ["Custom GPT", ".cursorrules", "Context"]
  },
  {
    id: 30,
    title_uz: "AI agentlar va avtomatizatsiya",
    title_ru: "AI-агенты и автоматизация",
    desc_uz: "Avtonom ishchi tizimlar. Make, n8n kabi vizual avtomatlashtirish platformalari yoki CrewAI kabi agent karkaslari yordamida inson ishtirokisiz ishlaydigan zanjirli vazifalarni sozlash.",
    desc_ru: "Автоматизация с помощью автономных ИИ-агентов. Настройка бесшовных рабочих процессов без участия человека с помощью платформ n8n, Make или агентных фреймворков вроде CrewAI.",
    tools: ["Make.com", "n8n", "CrewAI"]
  },
  {
    id: 31,
    title_uz: "Real keys-stadi",
    title_ru: "Реальный кейс-стади",
    desc_uz: "Real biznes vazifalarini hal etish. Noldan boshlab murakkab, to'liq ishlaydigan va foydalanuvchilarga ega bo'lgan katta tijorat loyihasini AI ko'magida muvaffaqiyatli qurish tahlili.",
    desc_ru: "Решение реальных бизнес-кейсов. Подробный разбор создания коммерческого полнофункционального проекта с нуля до первых пользователей исключительно под кураторством ИИ.",
    tools: ["SaaS Product", "Commercial Build", "AI Launch"]
  },
  {
    id: 32,
    title_uz: "Portfolio va kelajak",
    title_ru: "Портфолио и будущее",
    desc_uz: "Vibe Coder karyera yo'li. AI asrida raqobatbardosh portfolio yig'ish, freelancing va loyihalarni tezkor sotish orqali yuqori daromadli global mutaxassisga aylanish sirlari.",
    desc_ru: "Карьерный путь Vibe-разработчика. Сбор конкурентного портфолио в эпоху ИИ, секреты фриланса и быстрой монетизации проектов для становления высокооплачиваемым глобальным специалистом.",
    tools: ["GitHub Dev", "Portfolio", "Freelancing"]
  }
];

// High-fidelity original SVG vectors tailored for each of the 32 lessons with realistic layouts
function LessonIcon({ id, colorTheme }) {
  let strokeColor = "#a855f7"; // purple default
  if (colorTheme === 'blue') strokeColor = "#3b82f6";
  if (colorTheme === 'pink') strokeColor = "#ec4899";

  switch (id) {
    case 1:
      return (
        <svg className="w-10 h-10 illustration-svg-glow animate-pulse" viewBox="0 0 24 24" fill="none" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="4" fill={`${strokeColor}25`} />
          <circle cx="12" cy="12" r="1.5" fill={strokeColor} />
          <circle cx="4" cy="4" r="2" strokeWidth="2" />
          <circle cx="20" cy="4" r="2" strokeWidth="2" />
          <circle cx="4" cy="20" r="2" strokeWidth="2" />
          <circle cx="20" cy="20" r="2" strokeWidth="2" />
          <line x1="5.5" y1="5.5" x2="9.5" y2="9.5" strokeDasharray="1 1" />
          <line x1="18.5" y1="5.5" x2="14.5" y2="9.5" strokeDasharray="1 1" />
          <line x1="5.5" y1="18.5" x2="9.5" y2="14.5" strokeDasharray="1 1" />
          <line x1="18.5" y1="18.5" x2="14.5" y2="14.5" strokeDasharray="1 1" />
          <path d="M12 2v6M12 16v6M2 12h6M16 12h6" opacity="0.4" />
        </svg>
      );
    case 2:
      return (
        <svg className="w-10 h-10 illustration-svg-glow" viewBox="0 0 24 24" fill="none" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" strokeDasharray="4 2" />
          <path d="M12 6a6 6 0 0 1 6 6c0 1.2-.3 2.3-.9 3.2L12 12" fill={`${strokeColor}15`} />
          <path d="M8 12h8M9 15h6" />
          <polyline points="9 8 7 10 9 12" />
          <polyline points="15 8 17 10 15 12" />
          <circle cx="12" cy="12" r="1" fill={strokeColor} />
        </svg>
      );
    case 3:
      return (
        <svg className="w-10 h-10 illustration-svg-glow" viewBox="0 0 24 24" fill="none" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" fill={`${strokeColor}10`} />
          <circle cx="9" cy="9" r="1" fill={strokeColor} />
          <circle cx="13" cy="9" r="1" fill={strokeColor} />
          <circle cx="17" cy="9" r="1" fill={strokeColor} />
          <path d="M7 13h10" strokeDasharray="2 2" />
        </svg>
      );
    case 4:
      return (
        <svg className="w-10 h-10 illustration-svg-glow" viewBox="0 0 24 24" fill="none" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" fill={`${strokeColor}15`} />
          <path d="M19 12l2 2 4-4" strokeWidth="2" />
          <circle cx="21" cy="12" r="3" strokeDasharray="1 1" />
        </svg>
      );
    case 5:
      return (
        <svg className="w-10 h-10 illustration-svg-glow" viewBox="0 0 24 24" fill="none" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="2" fill={`${strokeColor}10`} />
          <path d="M3 8h18M3 14h18M9 3v18M15 3v18" />
          <circle cx="6" cy="5.5" r="0.75" fill={strokeColor} />
          <circle cx="12" cy="11" r="1" fill={strokeColor} />
        </svg>
      );
    case 6:
      return (
        <svg className="w-10 h-10 illustration-svg-glow" viewBox="0 0 24 24" fill="none" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="2" width="8" height="6" rx="1" fill={`${strokeColor}10`} />
          <rect x="14" y="16" width="8" height="6" rx="1" />
          <path d="M6 8v4a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2v-4" />
          <polyline points="15 10 18 8 21 10" />
        </svg>
      );
    case 7:
      return (
        <svg className="w-10 h-10 illustration-svg-glow" viewBox="0 0 24 24" fill="none" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" strokeDasharray="3 3" />
          <path d="M8 12h8M12 8v8" />
          <polygon points="12 2 15 7 9 7" fill={strokeColor} />
          <circle cx="12" cy="12" r="3" fill={`${strokeColor}20`} />
        </svg>
      );
    case 8:
      return (
        <svg className="w-10 h-10 illustration-svg-glow" viewBox="0 0 24 24" fill="none" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" fill={`${strokeColor}10`} />
          <line x1="6" y1="9" x2="18" y2="9" />
          <line x1="6" y1="13" x2="14" y2="13" />
          <circle cx="16" cy="13" r="1" fill={strokeColor} />
        </svg>
      );
    case 9:
      return (
        <svg className="w-10 h-10 illustration-svg-glow" viewBox="0 0 24 24" fill="none" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2L2 7l10 5 10-5-10-5z" fill={`${strokeColor}15`} />
          <path d="M2 17l10 5 10-5M2 12l10 5 10-5" />
          <circle cx="12" cy="7" r="1.5" fill={strokeColor} />
        </svg>
      );
    case 10:
      return (
        <svg className="w-10 h-10 illustration-svg-glow" viewBox="0 0 24 24" fill="none" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 3H2L10 12.46V19l4 2v-8.54L22 3z" fill={`${strokeColor}10`} />
          <line x1="12" y1="3" x2="12" y2="10" strokeWidth="2" />
          <circle cx="12" cy="6" r="1.5" fill={strokeColor} />
        </svg>
      );
    case 11:
      return (
        <svg className="w-10 h-10 illustration-svg-glow" viewBox="0 0 24 24" fill="none" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="12" cy="5" rx="9" ry="3" fill={`${strokeColor}20`} />
          <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
          <path d="M3 11c0 1.66 4 3 9 3s9-1.34 9-3" />
          <line x1="12" y1="8" x2="12" y2="18" strokeDasharray="2 2" />
        </svg>
      );
    case 12:
      return (
        <svg className="w-10 h-10 illustration-svg-glow" viewBox="0 0 24 24" fill="none" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <circle cx="8.5" cy="8.5" r="1.5" fill={strokeColor} />
          <path d="M21 15l-5-5L5 21" fill={`${strokeColor}10`} />
          <circle cx="17" cy="6" r="1" fill={strokeColor} />
        </svg>
      );
    case 13:
      return (
        <svg className="w-10 h-10 illustration-svg-glow" viewBox="0 0 24 24" fill="none" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="4" width="20" height="16" rx="2" fill={`${strokeColor}10`} />
          <path d="M6 8h12M6 12h8M6 16h10" />
          <circle cx="16" cy="12" r="1" fill={strokeColor} />
        </svg>
      );
    case 14:
      return (
        <svg className="w-10 h-10 illustration-svg-glow" viewBox="0 0 24 24" fill="none" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" fill={`${strokeColor}10`} />
          <polyline points="14 2 14 8 20 8" />
          <line x1="8" y1="13" x2="16" y2="13" />
          <line x1="8" y1="17" x2="12" y2="17" />
        </svg>
      );
    case 15:
      return (
        <svg className="w-10 h-10 illustration-svg-glow" viewBox="0 0 24 24" fill="none" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" fill={`${strokeColor}10`} />
          <circle cx="8" cy="12" r="1.5" fill={strokeColor} />
          <line x1="9.5" y1="12" x2="16" y2="12" />
        </svg>
      );
    case 16:
      return (
        <svg className="w-10 h-10 illustration-svg-glow" viewBox="0 0 24 24" fill="none" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
          <line x1="14" y1="4" x2="10" y2="20" strokeWidth="2" />
        </svg>
      );
    case 17:
      return (
        <svg className="w-10 h-10 illustration-svg-glow animate-spin-slow" viewBox="0 0 24 24" fill="none" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="2.5" fill={strokeColor} />
          <ellipse cx="12" cy="12" rx="10" ry="3.5" transform="rotate(30,12,12)" />
          <ellipse cx="12" cy="12" rx="10" ry="3.5" transform="rotate(90,12,12)" />
          <ellipse cx="12" cy="12" rx="10" ry="3.5" transform="rotate(150,12,12)" fill={`${strokeColor}05`} />
        </svg>
      );
    case 18:
      return (
        <svg className="w-10 h-10 illustration-svg-glow" viewBox="0 0 24 24" fill="none" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="2" fill={`${strokeColor}10`} />
          <circle cx="12" cy="12" r="3" fill={`${strokeColor}20`} />
          <path d="M12 2v4M12 18v4M2 12h4M18 12h4" strokeDasharray="1 1" />
        </svg>
      );
    case 19:
      return (
        <svg className="w-10 h-10 illustration-svg-glow" viewBox="0 0 24 24" fill="none" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="2" width="20" height="20" rx="4" />
          <path d="M12 6v12M6 12h12" />
          <circle cx="12" cy="12" r="3" strokeWidth="2" fill={`${strokeColor}10`} />
        </svg>
      );
    case 20:
      return (
        <svg className="w-10 h-10 illustration-svg-glow" viewBox="0 0 24 24" fill="none" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="7" height="7" rx="1" fill={`${strokeColor}10`} />
          <rect x="14" y="3" width="7" height="7" rx="1" />
          <rect x="3" y="14" width="7" height="7" rx="1" />
          <rect x="14" y="14" width="7" height="7" rx="1" fill={`${strokeColor}10`} />
          <path d="M10 6h4M7 10v4M14 6h3v8M14 17h-4" />
        </svg>
      );
    case 21:
      return (
        <svg className="w-10 h-10 illustration-svg-glow animate-pulse" viewBox="0 0 24 24" fill="none" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="11" width="18" height="11" rx="2" fill={`${strokeColor}15`} />
          <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          <circle cx="12" cy="16" r="1.5" fill={strokeColor} />
          <path d="M12 17.5v2" strokeWidth="2" />
        </svg>
      );
    case 22:
      return (
        <svg className="w-10 h-10 illustration-svg-glow" viewBox="0 0 24 24" fill="none" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <line x1="12" y1="2" x2="12" y2="22" strokeDasharray="3 3" />
          <ellipse cx="12" cy="5" rx="7" ry="2.5" fill={`${strokeColor}25`} />
          <ellipse cx="12" cy="12" rx="7" ry="2.5" fill={`${strokeColor}25`} />
          <ellipse cx="12" cy="19" rx="7" ry="2.5" fill={`${strokeColor}25`} />
        </svg>
      );
    case 23:
      return (
        <svg className="w-10 h-10 illustration-svg-glow" viewBox="0 0 24 24" fill="none" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="5" width="20" height="14" rx="2" />
          <path d="M6 12h12M12 8v8" />
          <circle cx="12" cy="12" r="3" fill={`${strokeColor}20`} />
        </svg>
      );
    case 24:
      return (
        <svg className="w-10 h-10 illustration-svg-glow animate-bounce" viewBox="0 0 24 24" fill="none" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <polyline points="17 8 12 3 7 8" />
          <line x1="12" y1="3" x2="12" y2="15" strokeWidth="2" />
        </svg>
      );
    case 25:
      return (
        <svg className="w-10 h-10 illustration-svg-glow" viewBox="0 0 24 24" fill="none" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <circle cx="12" cy="12" r="7" strokeDasharray="2 1" />
          <circle cx="12" cy="12" r="3" fill={strokeColor} />
          <path d="M12 2v4M12 18v4M2 12h4M18 12h4" />
        </svg>
      );
    case 26:
      return (
        <svg className="w-10 h-10 illustration-svg-glow" viewBox="0 0 24 24" fill="none" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <line x1="4.93" y1="4.93" x2="19.07" y2="19.07" strokeWidth="2" />
          <circle cx="12" cy="12" r="4" fill={`${strokeColor}20`} strokeWidth="1" />
        </svg>
      );
    case 27:
      return (
        <svg className="w-10 h-10 illustration-svg-glow" viewBox="0 0 24 24" fill="none" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4.5 16.5c-1.5 1.5-2.5 3.5-2.5 5.5h6c0-2-1-4-3.5-5.5z" />
          <path d="M12 2C12 2 7 7 7 14c0 2.76 2.24 5 5 5s5-2.24 5-14c0-7-5-7-5-7z" fill={`${strokeColor}20`} />
          <circle cx="12" cy="9" r="1.5" fill={strokeColor} />
        </svg>
      );
    case 28:
      return (
        <svg className="w-10 h-10 illustration-svg-glow" viewBox="0 0 24 24" fill="none" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="3" width="20" height="14" rx="2" fill={`${strokeColor}10`} />
          <polyline points="2 10 6 10 9 5 12 15 15 8 18 10 22 10" strokeWidth="2" />
          <line x1="6" y1="21" x2="18" y2="21" />
          <circle cx="12" cy="10" r="1" fill={strokeColor} />
        </svg>
      );
    case 29:
      return (
        <svg className="w-10 h-10 illustration-svg-glow animate-pulse" viewBox="0 0 24 24" fill="none" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="6" width="18" height="12" rx="3" fill={`${strokeColor}15`} />
          <circle cx="8" cy="12" r="1.5" fill={strokeColor} />
          <circle cx="16" cy="12" r="1.5" fill={strokeColor} />
          <path d="M9 15h6" />
          <line x1="12" y1="6" x2="12" y2="3" />
          <circle cx="12" cy="2" r="1" fill={strokeColor} />
        </svg>
      );
    case 30:
      return (
        <svg className="w-10 h-10 illustration-svg-glow animate-spin-slow" viewBox="0 0 24 24" fill="none" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="4" fill={`${strokeColor}20`} />
          <circle cx="12" cy="12" r="1" fill={strokeColor} />
          <path d="M12 2v4M12 18v4M2 12h4M18 12h4" />
          <path d="M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" opacity="0.6" />
        </svg>
      );
    case 31:
      return (
        <svg className="w-10 h-10 illustration-svg-glow" viewBox="0 0 24 24" fill="none" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="4 22 9 7 14 12 20 2" fill={`${strokeColor}10`} />
          <path d="M20 2h-6v6h6V2z" fill={strokeColor} strokeWidth="2" />
          <line x1="4" y1="22" x2="20" y2="22" />
          <circle cx="20" cy="2" r="1" fill={strokeColor} />
        </svg>
      );
    case 32:
      return (
        <svg className="w-10 h-10 illustration-svg-glow" viewBox="0 0 24 24" fill="none" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" fill={`${strokeColor}30`} />
          <circle cx="12" cy="12" r="4" fill={strokeColor} />
          <circle cx="12" cy="12" r="1" fill="#ffffff" />
        </svg>
      );
  }
}

// Beautiful high-fidelity SVG logos for industry standard instruments
function ToolLogo({ name, colorTheme }) {
  let color = "#a855f7"; // purple
  if (colorTheme === 'blue') color = "#3b82f6";
  if (colorTheme === 'pink') color = "#ec4899";

  switch (name) {
    case "OpenAI":
    case "ChatGPT":
    case "GPT-4o":
    case "OpenAI API":
      return (
        <svg className="w-4 h-4 mr-1 animate-spin-slow" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round">
          <path d="M12 2a10 10 0 0 1 8 13.5M12 2A10 10 0 0 0 4 15.5" />
          <path d="M12 8a4 4 0 1 1-4 4 4 4 0 0 1 4-4" fill={`${color}20`} />
          <circle cx="12" cy="12" r="1" fill={color} />
        </svg>
      );
    case "Claude":
    case "Claude 3.5":
    case "Claude 3.5":
      return (
        <svg className="w-4 h-4 mr-1" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round">
          <polygon points="12 2 15 9 22 9 17 14 19 21 12 17 5 21 7 14 2 9 9 9 12 2" fill={`${color}15`} />
        </svg>
      );
    case "Cursor":
      return (
        <svg className="w-4 h-4 mr-1" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="9 17 4 12 9 7" />
          <polyline points="15 7 20 12 15 17" />
        </svg>
      );
    case "React":
      return (
        <svg className="w-4 h-4 mr-1 animate-spin-slow" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5">
          <ellipse cx="12" cy="12" rx="9" ry="3" transform="rotate(30,12,12)" />
          <ellipse cx="12" cy="12" rx="9" ry="3" transform="rotate(90,12,12)" />
          <circle cx="12" cy="12" r="1.5" fill={color} />
        </svg>
      );
    case "Next.js":
      return (
        <svg className="w-4 h-4 mr-1" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round">
          <circle cx="12" cy="12" r="10" />
          <path d="M7 17l6-10M13 7v10M17 7v10" />
        </svg>
      );
    case "PostgreSQL":
    case "MySQL":
    case "Pinecone":
    case "VectorDB":
      return (
        <svg className="w-4 h-4 mr-1 animate-pulse" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5">
          <rect x="4" y="10" width="16" height="11" rx="2" fill={`${color}15`} />
          <ellipse cx="12" cy="5" rx="6" ry="2" />
          <line x1="12" y1="7" x2="12" y2="10" />
        </svg>
      );
    case "Vercel":
    case "Railway":
    case "Docker":
      return (
        <svg className="w-4 h-4 mr-1" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="12 2 22 20 2 20 12 2" fill={`${color}15`} />
        </svg>
      );
    case "Telegram":
    case "Telegram API":
      return (
        <svg className="w-4 h-4 mr-1" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="22 2 2 9 9 13 22 2" />
          <polygon points="22 2 9 13 13 22 22 2" fill={`${color}10`} />
        </svg>
      );
    case "Stripe":
      return (
        <svg className="w-4 h-4 mr-1" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round">
          <path d="M12 2L2 7l10 5 10-5-10-5z" />
          <path d="M2 17l10 5 10-5" />
        </svg>
      );
    case "Sentry":
    case "Winston Logs":
      return (
        <svg className="w-4 h-4 mr-1" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round">
          <circle cx="12" cy="12" r="10" strokeDasharray="3 3" />
          <circle cx="12" cy="12" r="5" fill={`${color}20`} />
          <circle cx="12" cy="12" r="1" fill={color} />
        </svg>
      );
    case "Make.com":
    case "n8n":
      return (
        <svg className="w-4 h-4 mr-1" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5">
          <circle cx="6" cy="6" r="2" />
          <circle cx="18" cy="18" r="2" fill={`${color}20`} />
          <circle cx="18" cy="6" r="2" />
          <line x1="8" y1="6" x2="16" y2="6" />
          <line x1="6" y1="8" x2="16" y2="16" strokeDasharray="2 2" />
        </svg>
      );
    default: // generic tool fallback tag
      return (
        <svg className="w-4 h-4 mr-1" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="8" x2="12" y2="16" />
          <line x1="8" y1="12" x2="16" y2="12" />
        </svg>
      );
  }
}

// Highly comprehensive real-life examples and dynamic layouts for all 32 lessons
function LessonVisual({ id, colorTheme, lang }) {
  let mainColor = "text-purple-400";
  let bgGradient = "from-purple-500/10 to-transparent";
  let borderGlow = "border-purple-500/20";
  let tagColor = "bg-purple-500/20 text-purple-200 border-purple-500/30";

  if (colorTheme === 'blue') {
    mainColor = "text-blue-400";
    bgGradient = "from-blue-500/10 to-transparent";
    borderGlow = "border-blue-500/20";
    tagColor = "bg-blue-500/20 text-blue-200 border-blue-500/30";
  } else if (colorTheme === 'pink') {
    mainColor = "text-pink-400";
    bgGradient = "from-pink-500/10 to-transparent";
    borderGlow = "border-pink-500/20";
    tagColor = "bg-pink-500/20 text-pink-200 border-pink-500/30";
  }

  const boxClass = `w-full h-full flex flex-col justify-between items-stretch text-[10px] font-mono tracking-wide rounded-xl bg-gradient-to-b ${bgGradient} border ${borderGlow} p-2.5 overflow-hidden select-none`;

  switch (id) {
    case 1:
      return (
        <div className={boxClass}>
          <div className="flex justify-between items-center text-[8px] text-white/40">
            <span>LLM MECHANISM</span>
            <span className={tagColor + " px-1 rounded border text-[7px]"}>TOKENIZATION</span>
          </div>
          <div className="bg-black/50 p-1.5 rounded text-[8px] leading-relaxed text-left text-white/90">
            <span className={mainColor}>[INPUT]</span> "AI" ➔ <span className="text-green-300">[13382]</span> <span className="text-white/40">|</span> <span className={mainColor}>[PREDICT]</span> "is changing..."
          </div>
        </div>
      );
    case 2:
      return (
        <div className={boxClass}>
          <div className="flex justify-between items-center text-[8px] text-white/40">
            <span>VIBE DEVELOPER SYSTEM</span>
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-ping"></span>
          </div>
          <div className="bg-black/50 p-1.5 rounded text-[8px] leading-relaxed text-left text-white/90">
            <span className={mainColor}>PROMPT &gt;</span> {lang === 'uz' ? '"React+Tailwind ob-havo loyihasini noldan yarat"' : '"Создай с нуля React+Tailwind проект погоды"'}
          </div>
        </div>
      );
    case 3:
      return (
        <div className={boxClass}>
          <div className="flex justify-between items-center text-[8px] text-white/40">
            <span>PROMPT ENGINEERING</span>
            <span className="text-green-400 font-bold">100% SPECIFIC</span>
          </div>
          <div className="bg-black/50 p-1.5 rounded text-[7.5px] leading-relaxed text-left text-white/90">
            <span className="text-red-400 line-through">Bad: "Kodni tuzat"</span> <span className="text-white/40">|</span> <span className="text-green-400 font-semibold">Good: "TypeScript 5.0 da map xatosini hal et"</span>
          </div>
        </div>
      );
    case 4:
      return (
        <div className={boxClass}>
          <div className="flex justify-between items-center text-[8px] text-white/40">
            <span>SYSTEM CONTEXT ROLE</span>
            <span className={tagColor + " px-1 rounded border text-[7px]"}>PERSONA</span>
          </div>
          <div className="bg-black/50 p-1.5 rounded text-[8px] leading-relaxed text-left text-white/90">
            <span className={mainColor}>SYSTEM &gt;</span> "{lang === 'uz' ? 'Sen senior dasturchisan, eng toza arxitekturada yoz' : 'Ты senior разработчик, пиши в чистейшей архитектуре'}"
          </div>
        </div>
      );
    case 5:
      return (
        <div className={boxClass}>
          <div className="flex justify-between items-center text-[8px] text-white/40">
            <span>STRUCTURED JSON OUTPUT</span>
            <span className="text-pink-400 text-[8px] font-bold">{"{}"}</span>
          </div>
          <div className="bg-black/60 p-1.5 rounded text-[7.5px] leading-none text-left text-white/90 font-mono">
            {"{"} <span className="text-blue-400">"status"</span>: <span className="text-green-300">200</span>, <span className="text-blue-400">"data"</span>: <span className="text-purple-300">"structured"</span> {"}"}
          </div>
        </div>
      );
    case 6:
      return (
        <div className={boxClass}>
          <div className="flex justify-between items-center text-[8px] text-white/40">
            <span>CHAIN OF THOUGHT LOGIC</span>
            <span className="text-yellow-400 text-[7px]">STEP-BY-STEP</span>
          </div>
          <div className="bg-black/50 p-1.5 rounded text-[7.5px] leading-relaxed text-left text-white/90">
            <span className={mainColor}>THINKING &gt;</span> 1. Analyze database ➔ 2. Plan schema ➔ 3. Write SQL DDL
          </div>
        </div>
      );
    case 7:
      return (
        <div className={boxClass}>
          <div className="flex justify-between items-center text-[8px] text-white/40">
            <span>FEW-SHOT EXAMPLES</span>
            <span className="text-blue-400 text-[7px]">IN-CONTEXT LEARNING</span>
          </div>
          <div className="bg-black/50 p-1.5 rounded text-[7px] leading-tight text-left text-white/80 space-y-0.5">
            <div>Ex 1: "Odam" ➔ Human <span className="text-white/30">|</span> Ex 2: "Kitob" ➔ Book</div>
            <div className={`font-semibold ${mainColor}`}>Input &gt; "Dasturchi" ➔ Developer [Auto]</div>
          </div>
        </div>
      );
    case 8:
      return (
        <div className={boxClass}>
          <div className="flex justify-between items-center text-[8px] text-white/40">
            <span>PROMPT PIPELINE</span>
            <span className="text-purple-400 text-[7px]">MULTI-STAGE</span>
          </div>
          <div className="bg-black/50 p-1.5 rounded text-[7.5px] leading-relaxed text-left text-white/90">
            <span className="text-white/40">[Stage 1]</span> DB Spec ➔ <span className={`font-semibold ${mainColor}`}>[Stage 2 API]</span> Generate Express endpoints
          </div>
        </div>
      );
    case 9:
      return (
        <div className={boxClass}>
          <div className="flex justify-between items-center text-[8px] text-white/40">
            <span>META-PROMPT GENERATOR</span>
            <span className="text-green-400 text-[7px]">DYNAMIC TEMPLATE</span>
          </div>
          <div className="bg-black/50 p-1.5 rounded text-[8px] leading-relaxed text-left text-white/90">
            <span className={mainColor}>META &gt;</span> "Create a prompt that instructs AI to generate clean Tailwind styles..."
          </div>
        </div>
      );
    case 10:
      return (
        <div className={boxClass}>
          <div className="flex justify-between items-center text-[8px] text-white/40">
            <span>PROMPT SIZE REDUCTION</span>
            <span className="text-green-400 text-[7px]">TOKEN SAVER</span>
          </div>
          <div className="flex justify-around items-center text-[8px] py-1 bg-black/40 rounded">
            <span className="text-red-400 line-through">1,200 Words</span>
            <span className="text-white/30">➔</span>
            <span className={`font-bold ${mainColor}`}>240 Tokens (Optimized)</span>
          </div>
        </div>
      );
    case 11:
      return (
        <div className={boxClass}>
          <div className="flex justify-between items-center text-[8px] text-white/40">
            <span>RAG COGNITIVE SEARCH</span>
            <span className="text-blue-400 text-[7px]">VECTOR DATABASE</span>
          </div>
          <div className="bg-black/50 p-1.5 rounded text-[7.5px] leading-relaxed text-left text-white/90">
            <span className={mainColor}>Embeddings &gt;</span> Match: "auth.js" similarity coefficient = <span className="text-green-300">0.965</span>
          </div>
        </div>
      );
    case 12:
      return (
        <div className={boxClass}>
          <div className="flex justify-between items-center text-[8px] text-white/40">
            <span>MULTIMODAL CONTEXT</span>
            <span className="text-pink-400 text-[7px]">IMAGE + TEXT</span>
          </div>
          <div className="bg-black/50 p-1.5 rounded text-[8px] leading-relaxed text-left text-white/90">
            <span className={mainColor}>INPUT &gt;</span> layout_mockup.png + "Translate this UI grid to Tailwind CSS code"
          </div>
        </div>
      );
    case 13:
      return (
        <div className={boxClass}>
          <div className="flex justify-between items-center text-[8px] text-white/40">
            <span>INTELLIGENT IDE AUTOCOMPLETE</span>
            <span className="text-blue-400 text-[7px]">CURSOR CMD+I</span>
          </div>
          <div className="bg-black/50 p-1.5 rounded text-[7px] leading-tight text-left text-white/80 font-mono">
            <span className="text-white/40">1 |</span> import React from 'react';<br/>
            <span className="text-white/40">2 |</span> <span className="text-green-400 font-bold animate-pulse">// Tab to accept AI autocomplete</span>
          </div>
        </div>
      );
    case 14:
      return (
        <div className={boxClass}>
          <div className="flex justify-between items-center text-[8px] text-white/40">
            <span>PRODUCT REQUIREMENT SPEC</span>
            <span className="text-green-400 text-[7px]">PRD</span>
          </div>
          <div className="bg-black/50 p-1.5 rounded text-[7.5px] leading-tight text-left text-white/80 space-y-0.5">
            <div>✔ OAuth2 logins via google/GitHub</div>
            <div>✔ Postgres DB schema for posts and users</div>
          </div>
        </div>
      );
    case 15:
      return (
        <div className={boxClass}>
          <div className="flex justify-between items-center text-[8px] text-white/40">
            <span>PROJECT ARCHITECTURE FILE TREE</span>
            <span className="text-purple-400 text-[7px]">BOILERPLATE</span>
          </div>
          <div className="bg-black/50 p-1 rounded text-[7px] leading-none text-left text-white/70 font-mono space-y-0.5">
            <div>📂 src/ ➔ 📂 routes/ ➔ 📄 api.js</div>
            <div>📂 views/ ➔ 📄 main.jsx <span className="text-white/30">|</span> 📄 package.json</div>
          </div>
        </div>
      );
    case 16:
      return (
        <div className={boxClass}>
          <div className="flex justify-between items-center text-[8px] text-white/40">
            <span>WEB DEV FRONTEND SYNTAX</span>
            <span className="text-pink-400 text-[7px]">HTML/CSS/JS</span>
          </div>
          <div className="bg-black/50 p-1.5 rounded text-[7.5px] leading-none text-left text-white/80 font-mono">
            <span className="text-blue-300">&lt;button</span> <span className="text-yellow-200">class</span>=<span className="text-green-300">"rounded-2xl bg-white/10"</span><span className="text-blue-300">&gt;</span>Vibe<span className="text-blue-300">&lt;/button&gt;</span>
          </div>
        </div>
      );
    case 17:
      return (
        <div className={boxClass}>
          <div className="flex justify-between items-center text-[8px] text-white/40">
            <span>REACT FUNCTIONAL COMPONENT</span>
            <span className="text-blue-400 text-[7px]">⚛ JSX</span>
          </div>
          <div className="bg-black/50 p-1.5 rounded text-[7.5px] leading-none text-left text-white/80 font-mono">
            <span className="text-pink-400">export default function</span> <span className="text-yellow-300">Card</span>({"{"} title {"}"}) {"{"} return ... {"}"}
          </div>
        </div>
      );
    case 18:
      return (
        <div className={boxClass}>
          <div className="flex justify-between items-center text-[8px] text-white/40">
            <span>UI ITERATIVE CORRECTIONS</span>
            <span className="text-green-400 text-[7px]">UX FEEDBACK</span>
          </div>
          <div className="bg-black/50 p-1.5 rounded text-[7.5px] leading-relaxed text-left text-white/90">
            <span className={mainColor}>Prompt &gt;</span> "Make all buttons fully rounded (rounded-full) and add glassmorphism blur"
          </div>
        </div>
      );
    case 19:
      return (
        <div className={boxClass}>
          <div className="flex justify-between items-center text-[8px] text-white/40">
            <span>EXPRESS REST ENDPOINT</span>
            <span className="text-green-400 text-[7px]">API</span>
          </div>
          <div className="bg-black/50 p-1.5 rounded text-[7.5px] leading-none text-left text-white/80 font-mono">
            app.<span className="text-blue-300">get</span>(<span className="text-green-300">'/api/v1/users'</span>, (req, res) =&gt; res.<span className="text-purple-300">json</span>(users));
          </div>
        </div>
      );
    case 20:
      return (
        <div className={boxClass}>
          <div className="flex justify-between items-center text-[8px] text-white/40">
            <span>POSTGRESQL DDL COMMAND</span>
            <span className="text-blue-400 text-[7px]">SQL SCHEMA</span>
          </div>
          <div className="bg-black/50 p-1.5 rounded text-[7px] leading-none text-left text-white/80 font-mono">
            <span className="text-pink-400">CREATE TABLE</span> users (id <span className="text-purple-300">SERIAL PRIMARY KEY</span>, name <span className="text-purple-300">TEXT</span>);
          </div>
        </div>
      );
    case 21:
      return (
        <div className={boxClass}>
          <div className="flex justify-between items-center text-[8px] text-white/40">
            <span>JWT AUTHENTICATION LOGIC</span>
            <span className="text-red-400 text-[7px]">SECURITY</span>
          </div>
          <div className="bg-black/50 p-1.5 rounded text-[7px] leading-none text-left text-white/80 font-mono">
            jwt.<span className="text-blue-300">sign</span>({"{"} userId: <span className="text-green-300">123</span> {"}"}, process.env.JWT_SECRET);
          </div>
        </div>
      );
    case 22:
      return (
        <div className={boxClass}>
          <div className="flex justify-between items-center text-[8px] text-white/40">
            <span>CLIENT-SERVER FETCH DATA</span>
            <span className="text-green-400 text-[7px]">INTEGRATION</span>
          </div>
          <div className="bg-black/50 p-1.5 rounded text-[7px] leading-none text-left text-white/80 font-mono leading-tight">
            fetch(<span className="text-green-300">'/api/data'</span>).then(res =&gt; res.json()).then(setDbData);
          </div>
        </div>
      );
    case 23:
      return (
        <div className={boxClass}>
          <div className="flex justify-between items-center text-[8px] text-white/40">
            <span>TELEGRAM NODE BOT CODE</span>
            <span className="text-blue-400 text-[7px]">BOT API</span>
          </div>
          <div className="bg-black/50 p-1.5 rounded text-[7px] leading-none text-left text-white/80 font-mono leading-tight">
            bot.<span className="text-blue-300">onText</span>(<span className="text-green-300">/\/start/</span>, (msg) =&gt; bot.<span className="text-purple-300">sendMessage</span>(msg.chat.id, 'Hi'));
          </div>
        </div>
      );
    case 24:
      return (
        <div className={boxClass}>
          <div className="flex justify-between items-center text-[8px] text-white/40">
            <span>CLOUDINARY IMAGE UPLOAD</span>
            <span className="text-purple-400 text-[7px]">MEDIA SERVICE</span>
          </div>
          <div className="bg-black/50 p-1.5 rounded text-[7px] leading-none text-left text-white/80 font-mono leading-tight">
            cloudinary.uploader.<span className="text-blue-300">upload</span>(file.path, {"{"} folder: <span className="text-green-300">"uploads"</span> {"}"});
          </div>
        </div>
      );
    case 25:
      return (
        <div className={boxClass}>
          <div className="flex justify-between items-center text-[8px] text-white/40">
            <span>JEST UNIT TEST ASSERTION</span>
            <span className="text-green-400 text-[7px]">SUCCESSFUL TEST</span>
          </div>
          <div className="bg-black/50 p-1.5 rounded text-[7px] leading-none text-left text-white/80 font-mono">
            <span className="text-blue-300">expect</span>(screen.getByText(<span className="text-green-300">'Vibe'</span>)).<span className="text-purple-300">toBeInTheDocument</span>();
          </div>
        </div>
      );
    case 26:
      return (
        <div className={boxClass}>
          <div className="flex justify-between items-center text-[8px] text-white/40">
            <span>DEBUG STACK TRACE ERROR</span>
            <span className="text-red-400 text-[7px]">CONSOLE EXCEPTION</span>
          </div>
          <div className="bg-black/50 p-1.5 rounded text-[7px] leading-none text-left text-white/80 font-mono text-red-300 font-bold leading-tight">
            TypeError: Cannot read properties of null (reading 'map')
          </div>
        </div>
      );
    case 27:
      return (
        <div className={boxClass}>
          <div className="flex justify-between items-center text-[8px] text-white/40">
            <span>GIT VERSION DEPLOY COMMAND</span>
            <span className="text-green-400 text-[7px]">PRODUCTION</span>
          </div>
          <div className="bg-black/50 p-1.5 rounded text-[7.5px] leading-relaxed text-left text-white/90">
            <span className="text-white/40">&gt;_</span> git push origin main ➔ <span className={`font-semibold ${mainColor}`}>Vercel CI/CD Build: Active</span>
          </div>
        </div>
      );
    case 28:
      return (
        <div className={boxClass}>
          <div className="flex justify-between items-center text-[8px] text-white/40">
            <span>WINSTON FILE LOGGER CODE</span>
            <span className="text-blue-400 text-[7px]">SYSTEM LOGS</span>
          </div>
          <div className="bg-black/50 p-1.5 rounded text-[7px] leading-none text-left text-white/80 font-mono">
            logger.<span className="text-blue-300">info</span>(<span className="text-green-300">"Database connections initialized on port 5432"</span>);
          </div>
        </div>
      );
    case 29:
      return (
        <div className={boxClass}>
          <div className="flex justify-between items-center text-[8px] text-white/40">
            <span>CURSOR CONFIG RULES FILE</span>
            <span className="text-purple-400 text-[7px]">.CURSORRULES</span>
          </div>
          <div className="bg-black/50 p-1.5 rounded text-[7.5px] leading-tight text-left text-white/80">
            "Prefer React functional components, write modular hooks, use strict TS."
          </div>
        </div>
      );
    case 30:
      return (
        <div className={boxClass}>
          <div className="flex justify-between items-center text-[8px] text-white/40">
            <span>AGENT INTEGRATION FLOW</span>
            <span className="text-green-400 text-[7px]">AUTOMATION</span>
          </div>
          <div className="bg-black/50 p-1.5 rounded text-[7px] leading-relaxed text-left text-white/90">
            New Lead ➔ <span className={`font-semibold ${mainColor}`}>Claude AI draft email</span> ➔ Send via SendGrid webhook
          </div>
        </div>
      );
    case 31:
      return (
        <div className={boxClass}>
          <div className="flex justify-between items-center text-[8px] text-white/40">
            <span>AI SAAS METRICS</span>
            <span className="text-green-400 text-[7px]">SUCCESS KEY</span>
          </div>
          <div className="bg-black/50 p-1.5 rounded text-[7.5px] leading-relaxed text-left text-white/90">
            <span className={mainColor}>Case:</span> SaaS product built in 48h, generating <span className="text-green-300 font-bold">$500+</span> revenue in 2 days.
          </div>
        </div>
      );
    case 32:
      return (
        <div className={boxClass}>
          <div className="flex justify-between items-center text-[8px] text-white/40">
            <span>VIBE CODER PORTFOLIO</span>
            <span className="text-yellow-400 text-[7px]">FINANCIAL FUTURE</span>
          </div>
          <div className="bg-black/50 p-1.5 rounded text-[7.5px] leading-relaxed text-left text-white/90">
            <span className={mainColor}>Portfolio:</span> 5 full-stack active web SaaS projects built using Vibe Coding.
          </div>
        </div>
      );
    default:
      return null;
  }
}

export default function App() {
  const [lang, setLang] = useState('uz');

  return (
    <div className="relative w-full min-h-screen flex flex-col justify-between items-center overflow-hidden">
      
      {/* Animated Liquid Background Blobs */}
      <div className="liquid-bg">
        <div className="liquid-blob blob-purple"></div>
        <div className="liquid-blob blob-blue"></div>
        <div className="liquid-blob blob-pink"></div>
      </div>

      {/* Floating Shimmering Glass Dust Particles */}
      <div className="floating-particle p-1"></div>
      <div className="floating-particle p-2"></div>
      <div className="floating-particle p-3"></div>
      <div className="floating-particle p-4"></div>
      <div className="floating-particle p-5"></div>

      {/* Floating Glassmorphic Language Switcher (Low Profile, Elegant) */}
      <div className="absolute top-6 right-6 z-50">
        <div className="lang-switcher-pill">
          <div 
            className="lang-switcher-slider"
            style={{
              width: '44px',
              transform: lang === 'uz' ? 'translateX(0px)' : 'translateX(43px)'
            }}
          />
          <button 
            className={`lang-switcher-btn ${lang === 'uz' ? 'active' : ''}`}
            onClick={() => setLang('uz')}
          >
            UZ
          </button>
          <button 
            className={`lang-switcher-btn ${lang === 'ru' ? 'active' : ''}`}
            onClick={() => setLang('ru')}
          >
            RU
          </button>
        </div>
      </div>

      {/* Main presentation content */}
      <main className="flex-1 w-full flex items-center justify-center py-4 px-4 overflow-hidden">
        <Swiper
          modules={[Keyboard, Mousewheel]}
          spaceBetween={30}
          slidesPerView={'auto'}
          centeredSlides={true}
          grabCursor={true}
          keyboard={{
            enabled: true,
          }}
          mousewheel={{
            forceToAxis: true,
          }}
          className="w-full flex items-center justify-center py-8"
        >
          {lessons.map((lesson) => {
            // Cycle card glow theme and glass orb colors based on lesson ID
            let glowClass = "active-glow-purple";
            let orbClass = "orb-purple";
            let themeColor = "purple";
            
            if (lesson.id % 3 === 2) {
              glowClass = "active-glow-blue";
              orbClass = "orb-blue";
              themeColor = "blue";
            } else if (lesson.id % 3 === 0) {
              glowClass = "active-glow-pink";
              orbClass = "orb-pink";
              themeColor = "pink";
            }

            return (
              <SwiperSlide key={lesson.id} className="max-w-[360px] sm:max-w-md w-full">
                <div className={`w-full px-6 py-6 sm:px-8 sm:py-8 liquid-glass-card ${glowClass} flex flex-col justify-between min-h-[490px] sm:min-h-[570px] select-none`}>
                  {/* Shiny Gradient Inner Glow Orb */}
                  <div className={`glass-glow-orb ${orbClass}`}></div>

                  {/* Main Card Content */}
                  <div className="relative z-10 flex-1 flex flex-col justify-between">
                    <div>
                      {/* Top Header Card Info */}
                      <div className="flex justify-between items-start mb-3">
                        {/* Beautiful custom vector illustration representing the specific lesson */}
                        <div className="p-2 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center shadow-lg">
                          <LessonIcon id={lesson.id} colorTheme={themeColor} />
                        </div>

                        {/* Slide progression indicators */}
                        <div className="flex flex-col items-end space-y-1">
                          <span className="number-mask text-4xl sm:text-5xl font-black tracking-tighter animate-pulse">
                            {lesson.id < 10 ? `0${lesson.id}` : lesson.id}
                          </span>
                          <span className="text-[9px] font-semibold tracking-widest text-white/30 bg-white/5 px-2 py-0.5 rounded-full border border-white/5 uppercase select-none">
                            {lesson.id} / 32
                          </span>
                        </div>
                      </div>

                      {/* Content with animated transition key when language switches */}
                      <div key={lang} className="transition-fade-content space-y-2">
                        {/* Title */}
                        <h2 className="text-lg sm:text-xl font-extrabold text-white leading-snug tracking-tight">
                          {lang === 'uz' ? lesson.title_uz : lesson.title_ru}
                        </h2>
                      </div>

                      {/* Dedicated premium visual graphic simulation with real tools & codes */}
                      <div className="my-3.5 w-full h-[95px] rounded-2xl bg-black/40 border border-white/10 overflow-hidden flex items-center justify-center p-2 relative shadow-inner">
                        <LessonVisual id={lesson.id} colorTheme={themeColor} lang={lang} />
                      </div>

                      {/* Glassy Tools Badges section for industry instruments */}
                      <div className="flex flex-wrap gap-1.5 my-3">
                        {lesson.tools.map((tool) => (
                          <div key={tool} className="flex items-center text-[8px] sm:text-[9px] font-medium tracking-wide text-white/70 bg-white/5 hover:bg-white/10 border border-white/10 px-2 py-1 rounded-lg transition-all duration-300">
                            <ToolLogo name={tool} colorTheme={themeColor} />
                            <span>{tool}</span>
                          </div>
                        ))}
                      </div>

                      {/* Glassy Neon Divider */}
                      <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-white/15 to-transparent my-2.5"></div>

                      {/* Description with animated transition key when language switches */}
                      <div key={`desc-${lang}`} className="transition-fade-content">
                        <p className="text-xs sm:text-sm text-gray-200/85 leading-relaxed font-light font-sans">
                          {lang === 'uz' ? lesson.desc_uz : lesson.desc_ru}
                        </p>
                      </div>
                    </div>

                    {/* Aesthetic Card Footer Tag */}
                    <div className="mt-5 pt-4 border-t border-white/5 flex items-center justify-between text-[9px] tracking-wider text-white/40 select-none font-mono">
                      <span>VIBE CODING ACADEMY</span>
                      <span className="animate-pulse">● SWIPE OR USE ARROWS</span>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>
      </main>

      {/* Required Footer (Centered, Beautiful, No Modul word, No menu, No header) */}
      <footer className="w-full py-5 text-center elegant-footer z-20">
        <p className="text-xs font-light tracking-[0.25em] text-white/50 lowercase">
          saddam teacher & iskandar teacher
        </p>
      </footer>
    </div>
  );
}
