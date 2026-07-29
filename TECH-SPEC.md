# Техническое задание: MVP-клон сайта supadupa.nl

## 1. Общие сведения

| Параметр | Значение |
|---|---|
| **Название проекта** | Supa Dupa — clone |
| **Цель** | Создать локальный MVP-клон сайта стратегического бренд-агентства supadupa.nl |
| **Статус** | MVP / proof-of-concept |
| **Дата анализа** | 2026-07-26 |
| **Источник** | https://www.supadupa.nl/ |

## 2. Архитектура

### 2.1 Рекомендуемый стек

```
Frontend:
  - Vite 6 + React 19 + TypeScript 5
  - Tailwind CSS 3.4
  - Framer Motion — анимации появления, hover, page-transition
  - Swiper React — слайдер проектов
  - Lucide React — иконки
  - Google Fonts — Bricolage Grotesque

Опционально:
  - GSAP + ScrollTrigger — сложные scroll-эффекты
  - Lenis — smooth scroll (если нужен)
  - Node.js / Next.js API — backend для формы
```

### 2.2 Структура проекта

```
supadupa-clone/
├── index.html              # HTML-шаблон + Google Fonts
├── tailwind.config.js      # Дизайн-токены
├── postcss.config.js       # PostCSS pipeline
├── src/
│   ├── index.css           # Глобальные стили + анимации
│   ├── main.tsx            # Точка входа
│   ├── App.tsx             # Корневой компонент
│   └── components/
│       ├── Logo.tsx
│       ├── Navigation.tsx
│       ├── Hero.tsx
│       ├── WorkSlider.tsx
│       ├── AmbitionMarquee.tsx
│       ├── Transformation.tsx
│       ├── Updates.tsx
│       ├── Impact.tsx
│       ├── Contact.tsx
│       └── Footer.tsx
```

## 3. Дизайн-система

### 3.1 Цвета

| Токен | HEX | Назначение |
|---|---|---|
| `--light-green` | `#d3f773` | Акцент, кнопки, hero-текст, выделение |
| `--dark-green` | `#163300` | Тёмные секции, основной текст на лайме |
| `--text` | `#68785c` | Вторичный текст |
| `--white` | `#ffffff` | Белый фон |
| `--purple` | `#260a2f` | Цвет рамок формы |
| `--grey` | `#e0e0e0` | Пагинация, разделители |

### 3.2 Типографика

- **Шрифт:** `Bricolage Grotesque` (Google Fonts)
- **Hero:** `clamp(3.5rem, 18svw, 14rem)`, weight 800, letter-spacing `-0.3rem`
- **H2:** `clamp(2rem, 5vw, 4rem)`, weight 600
- **H3:** `clamp(1.5rem, 3.5vw, 3rem)`, weight 500
- **Body:** 16–18px, line-height 1.5
- **Marquee:** `clamp(2.5rem, 10vw, 7rem)`, weight 700

### 3.3 Компоненты UI

- **Кнопки:** pill-shape (`border-radius: 5rem`), padding `0.75–1rem 1.25–1.5rem`
- **Карточки:** `border-radius: 1.5rem`, padding `1.5–2rem`
- **Поля формы:** pill-shape input, `border: 1px solid #260a2f`
- **Навигация:** фиксированный header, лаймовое меню-оверлей

## 4. Страница и секции

### 4.1 Header / Navigation

- Фиксированная панель с логотипом слева
- Переключатель языка `en | nl` (декоративный)
- Кнопка «Menu» с лаймовым фоном
- Оверлей-меню на весь экран с ссылками:
  - Work, Ambition, Transition, Our impact, Get in touch
- Эффект: при наведении на одну ссылку остальные blur + opacity 0.5

### 4.2 Hero (`#work`)

- Полноэкранная секция `min-height: 100svh`
- Фон: анимированный radial-gradient на тёмно-зелёном (`#163300`)
- Контент по центру:
  - Label: *Welcome to the world of*
  - Title: **Supa Dupa** (огромный лаймовый текст)
  - Sub-label: *We are Supa Dupa*
  - Text: описание агентства
  - CTA: *Let's build good companies*
- Fade-in анимация элементов при загрузке

### 4.3 Work Slider (`#ambition`)

- Полноэкранный слайдер на основе Swiper
- 5 слайдов-кейсов:
  1. Marcellinus
  2. NieuweWeme
  3. Haafkes
  4. Hartman
  5. de Vakmakers
- Каждый слайд: фоновое изображение + затемнение + кнопка «Discover [Name]»
- Автоплей 7 секунд
- Кастомная пагинация: горизонтальные полосы с лаймовым прогрессом

### 4.4 Ambition Marquee (`#ambition-scroll`)

- Заголовок-утверждение о создании хороших компаний
- Бегущая строка на лаймовом фоне с тем же текстом
- CSS-animation marquee бесконечная

### 4.5 Transformation (`#transformation`)

- H3 lead + короткий текст
- 3 аккордеон-карточки услуг:
  - Strategy Development
  - Transition Management
  - Design that moves
- При клике/ховере карточка становится тёмно-зелёной, текст раскрывается
- Бегущая строка услуг внизу

### 4.6 Updates / Supa Powers (`#updates`)

- H2 *Our Supa Powers* + описание принципов
- 2 CTA-карточки:
  - Workshop-карточка (тёмная)
  - Collaboration-карточка (светлая)
- Каждая с кнопкой-стрелкой
- Разделитель: *There's no change → Without movement.*

### 4.7 Impact (`#impact`)

- H6 label + H3 title
- Карусель отзывов (5 штук)
  - Menno Kunst, Lucas Haafkes, Stefanie Sijtsma Semmekrot, Phillip Grob, Lars Nieuwenhoff
- Кнопки вперёд/назад + dots
- Сетка логотипов/имён клиентов

### 4.8 Get in touch (`#get-in-touch`)

- Бегущая строка *Get in touch*
- H3 + lead текст + CTA
- Контакты: phone, LinkedIn, email, Instagram, address
- Форма обратной связи:
  - Name (required)
  - Phone
  - Organization
  - Email (required)
  - Message
  - Submit
- Footer: copyright + Privacy Statement

## 5. Анимации и интерактив

| Эффект | Технология | Сложность |
|---|---|---|
| Fade-in элементов | Framer Motion / CSS | Низкая |
| Page loader | CSS + JS | Средняя |
| Бегущие строки | CSS `@keyframes marquee` | Низкая |
| Слайдер проектов | Swiper React + custom pagination | Средняя |
| Меню-оверлей с blur | CSS `:has()` + transition | Низкая |
| Аккордеон услуг | CSS max-height / Framer Motion | Низкая |
| Карусель отзывов | JS state + CSS transition | Низкая |
| Hover на кнопках | Tailwind transitions | Низкая |

## 6. Данные

### 6.1 Контентные массивы

```ts
const projects = [
  { name: 'Marcellinus', slug: 'de-marcellinus', image: '...' },
  { name: 'NieuweWeme', slug: 'nieuweweme', image: '...' },
  { name: 'Haafkes', slug: 'haafkes', image: '...' },
  { name: 'Hartman', slug: 'hartman', image: '...' },
  { name: 'de Vakmakers', slug: 'de-vakmakers', image: '...' },
]

const services = [
  { title: 'Strategy Development', text: '...' },
  { title: 'Transition Management', text: '...' },
  { title: 'Design that moves', text: '...' },
]

const testimonials = [
  { quote: '...', author: '...', role: '...' },
  // ...
]
```

### 6.2 Изображения

Для MVP используются placeholder-изображения с Unsplash. В продакшене заменить на:
- Оригинальные фото кейсов
- SVG-логотипы клиентов
- Оптимизированные WebP/AVIF

## 7. Форма обратной связи

### 7.1 Фронтенд

- Валидация HTML5 (`required`, `type="email"`)
- Состояние отправки: loading → success → reset
- Без перезагрузки страницы

### 7.2 Бэкенд (опционально)

```
POST /api/contact
Body: { name, phone, organization, email, message }
```

Реализация:
- Next.js API Route + Nodemailer / Resend
- Или Netlify Forms / Formspree для статичной версии

## 8. SEO и метаданные

```html
<title>Strategic brand agency for organisations in transition | Supa Dupa — Clone</title>
<meta name="description" content="Supa Dupa clone — strategic brand agency...">
```

- Semantic HTML (`section`, `header`, `footer`, `nav`, `h1–h6`)
- Alt-тексты для изображений
- Open Graph / Twitter Cards (по желанию)

## 9. Производительность

- Lazy-loading изображений (`loading="lazy"`)
- `will-change: transform` только на анимированных элементах
- Подключение шрифта с `display=swap`
- Минимизация JS: отказаться от тяжёлых библиотек там, где хватает CSS

## 10. Чеклист реализации

- [x] Создать Vite + React + TS проект
- [x] Настроить Tailwind CSS с дизайн-токенами
- [x] Подключить шрифт Bricolage Grotesque
- [x] Сверстать Navigation + меню-оверлей
- [x] Сверстать Hero с анимацией
- [x] Реализовать Work Slider на Swiper
- [x] Сверстать Ambition Marquee
- [x] Сверстать Transformation с аккордеоном
- [x] Сверстать Updates / Supa Powers
- [x] Реализовать Impact с каруселью отзывов
- [x] Сверстать Contact + форму
- [x] Добавить Footer
- [ ] Заменить placeholder-изображения на оригинальные
- [ ] Подключить backend для формы
- [ ] Настроить CI/CD
- [ ] Добавить тесты

## 11. Статичная версия

В проекте также создана версия без сборки:

```
supadupa-static/
├── index.html
├── style.css
└── script.js
```

Подходит для быстрого просмотра, хостинга на GitHub Pages / Netlify Drop без CI.

## 12. Запуск

```bash
cd supadupa-clone
npm install
npm run dev       # http://localhost:5173
npm run build     # production build → dist/
npm run preview   # preview production build
```

## 13. Референсы

- Оригинал: https://www.supadupa.nl/
- Шрифт: https://fonts.google.com/specimen/Bricolage+Grotesque
- Swiper: https://swiperjs.com/react
- Framer Motion: https://www.framer.com/motion/
