# Graph Report - F:/Agentic_Site/supadupa-clone/audit-graph-corpus  (2026-07-29)

## Corpus Check
- Corpus is ~876 words - fits in a single context window. You may not need a graph.

## Summary
- 47 nodes · 84 edges · 10 communities
- Extraction: 86% EXTRACTED · 14% INFERRED · 0% AMBIGUOUS · INFERRED: 12 edges (avg confidence: 0.81)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Целостность реализации и SEO
- Адаптивность и контекст аудитов
- Производительность JS-бандла
- Анимации и кастомный курсор
- Доступность и reduced-motion
- Touch-target и фокус
- Формы и ARIA
- Позитивные находки performance
- Полировка навигации
- UX лоадеров

## God Nodes (most connected - your core abstractions)
1. `UX/UI аудит: Supa Dupa Clone` - 28 edges
2. `Производительность (Performance)` - 9 edges
3. `Доступность (Accessibility)` - 8 edges
4. `Хардкод https://github.com / supadupa.nl в строках JSON-LD` - 8 edges
5. `Тяжёлый JavaScript-бандл блокирует мобильную производительность` - 7 edges
6. `Touch-target переключателя темы слишком мал` - 7 edges
7. `motion-vendor + react-vendor не предзагружаются` - 7 edges
8. `Кастомный курсор остаётся активным на гибридных тач-устройствах` - 6 edges
9. `Целостность реализации (Implementation Integrity)` - 5 edges
10. `/impeccable optimize` - 5 edges

## Surprising Connections (you probably didn't know these)
- `Motion-first, reduced-motion-second` --conceptually_related_to--> `Производительность (Performance)`  [INFERRED]
  UX_UI_AUDIT_RU.md → UX_UI_AUDIT_RU.md  _Bridges community 7 → community 4_
- `UX/UI аудит: Supa Dupa Clone` --conceptually_related_to--> `Доступность (Accessibility)`  [EXTRACTED]
  UX_UI_AUDIT_RU.md → UX_UI_AUDIT_RU.md  _Bridges community 1 → community 4_
- `UX/UI аудит: Supa Dupa Clone` --conceptually_related_to--> `Компонент изображений с AVIF/WebP srcset`  [EXTRACTED]
  UX_UI_AUDIT_RU.md → UX_UI_AUDIT_RU.md  _Bridges community 1 → community 7_
- `UX/UI аудит: Supa Dupa Clone` --conceptually_related_to--> `Целостность реализации (Implementation Integrity)`  [EXTRACTED]
  UX_UI_AUDIT_RU.md → UX_UI_AUDIT_RU.md  _Bridges community 1 → community 0_
- `UX/UI аудит: Supa Dupa Clone` --conceptually_related_to--> `Кастомный курсор остаётся активным на гибридных тач-устройствах`  [EXTRACTED]
  UX_UI_AUDIT_RU.md → UX_UI_AUDIT_RU.md  _Bridges community 1 → community 3_

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **P1 критичные проблемы** — audit_graph_corpus_ux_ui_audit_ru_issue_heavy_js_bundle, audit_graph_corpus_ux_ui_audit_ru_issue_ai_border_l4, audit_graph_corpus_ux_ui_audit_ru_issue_hardcoded_domains_jsonld [EXTRACTED 1.00]
- **P2 важные проблемы** — audit_graph_corpus_ux_ui_audit_ru_issue_theme_toggle_touch_target, audit_graph_corpus_ux_ui_audit_ru_issue_custom_cursor_hybrid_touch, audit_graph_corpus_ux_ui_audit_ru_issue_lenis_smooth_scroll, audit_graph_corpus_ux_ui_audit_ru_issue_form_errors_aria, audit_graph_corpus_ux_ui_audit_ru_issue_page_loader_min_delay [EXTRACTED 1.00]
- **Системные паттерны** — audit_graph_corpus_ux_ui_audit_ru_pattern_hardcoded_tailwind_colors, audit_graph_corpus_ux_ui_audit_ru_pattern_motion_first_reduced_motion_second, audit_graph_corpus_ux_ui_audit_ru_pattern_missing_focus_indicators [EXTRACTED 1.00]

## Communities (10 total, 0 thin omitted)

### Community 0 - "Целостность реализации и SEO"
Cohesion: 0.24
Nodes (10): /impeccable quieter, Целостность реализации (Implementation Integrity), index.html, border-l-4 акцент у цитаты — признак AI-сгенерированного UI, Хардкод https://github.com / supadupa.nl в строках JSON-LD, Хардкод Tailwind-цветов повсюду, SEO, src/pages/CasePage.tsx (+2 more)

### Community 1 - "Адаптивность и контекст аудитов"
Cohesion: 0.40
Nodes (6): Мобильное bottom-sheet с drag-to-dismiss и ловушкой фокуса, Формы + Notion/CRM, SEO + мета-теги + sitemap, Services + метрики кейсов, Адаптивность (Responsive Design), UX/UI аудит: Supa Dupa Clone

### Community 2 - "Производительность JS-бандла"
Cohesion: 0.60
Nodes (5): dist/assets/, Тяжёлый JavaScript-бандл блокирует мобильную производительность, motion-vendor + react-vendor не предзагружаются, motion-vendor, react-vendor

### Community 3 - "Анимации и кастомный курсор"
Cohesion: 0.50
Nodes (5): /impeccable optimize, Кастомный курсор остаётся активным на гибридных тач-устройствах, Lenis smooth scroll добавляет работу в main thread на каждом кадре, src/components/CustomCursor.tsx, src/hooks/useLenis.ts

### Community 4 - "Доступность и reduced-motion"
Cohesion: 0.50
Nodes (4): Доступность (Accessibility), Поисковая модалка с клавиатурной навигацией, Skip-to-content link с видимым состоянием фокуса, Motion-first, reduced-motion-second

### Community 5 - "Touch-target и фокус"
Cohesion: 0.50
Nodes (4): /impeccable adapt, Touch-target переключателя темы слишком мал, Нет видимых индикаторов фокуса на кастомных кнопках, .theme-toggle

### Community 6 - "Формы и ARIA"
Cohesion: 0.50
Nodes (4): /impeccable harden, Сообщения об ошибках форм появляются только под полями и не озвучиваются, src/components/Contact.tsx, WorkshopBooking

### Community 7 - "Позитивные находки performance"
Cohesion: 0.67
Nodes (3): Компонент изображений с AVIF/WebP srcset, PWA-манифест, service worker и офлайн-кэширование статики, Производительность (Performance)

### Community 8 - "Полировка навигации"
Cohesion: 0.67
Nodes (3): /impeccable polish, Дублирующаяся кнопка поиска в навигации, src/components/Navigation.tsx

### Community 9 - "UX лоадеров"
Cohesion: 0.67
Nodes (3): Page loader форсирует искусственный минимум в 600ms, src/components/PageLoader.tsx, User Experience (UX)

## Knowledge Gaps
- **14 isolated node(s):** `dist/assets/`, `src/pages/CasePage.tsx`, `.theme-toggle`, `src/components/CustomCursor.tsx`, `src/hooks/useLenis.ts` (+9 more)
  These have ≤1 connection - possible missing edges or undocumented components.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `UX/UI аудит: Supa Dupa Clone` connect `Адаптивность и контекст аудитов` to `Целостность реализации и SEO`, `Производительность JS-бандла`, `Анимации и кастомный курсор`, `Доступность и reduced-motion`, `Touch-target и фокус`, `Формы и ARIA`, `Позитивные находки performance`, `Полировка навигации`, `UX лоадеров`?**
  _High betweenness centrality (0.761) - this node is a cross-community bridge._
- **Why does `Touch-target переключателя темы слишком мал` connect `Touch-target и фокус` to `Полировка навигации`, `Адаптивность и контекст аудитов`, `Доступность и reduced-motion`?**
  _High betweenness centrality (0.108) - this node is a cross-community bridge._
- **Why does `Хардкод https://github.com / supadupa.nl в строках JSON-LD` connect `Целостность реализации и SEO` to `Адаптивность и контекст аудитов`, `Формы и ARIA`?**
  _High betweenness centrality (0.106) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `Производительность (Performance)` (e.g. with `Компонент изображений с AVIF/WebP srcset` and `PWA-манифест, service worker и офлайн-кэширование статики`) actually correct?**
  _`Производительность (Performance)` has 3 INFERRED edges - model-reasoned connections that need verification._
- **Are the 3 inferred relationships involving `Доступность (Accessibility)` (e.g. with `Поисковая модалка с клавиатурной навигацией` and `Skip-to-content link с видимым состоянием фокуса`) actually correct?**
  _`Доступность (Accessibility)` has 3 INFERRED edges - model-reasoned connections that need verification._
- **What connects `dist/assets/`, `src/pages/CasePage.tsx`, `.theme-toggle` to the rest of the system?**
  _14 weakly-connected nodes found - possible documentation gaps or missing edges._