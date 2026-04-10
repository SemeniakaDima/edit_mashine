# AquaLedger CRM — Design system (Stitch / Taste Standard)

**Проект:** вендинг привозной воды, операторская панель.  
**Источник методологии:** Google Stitch semantic design + stitch-design-taste (anti-generic UI).

---

## 1. Visual theme

Клинически чистый, тёплый светлый интерфейс: «архитектурная студия» — много воздуха, без перекрытий контента, без декоративного «AI slop». Плотность сбалансированная; акцент **один** — изумрудный сигнал для роста и статусов.

## 2. Color tokens (код)

| Роль | Hex | Применение |
|------|-----|------------|
| Canvas White | `#F9FAFB` | Фон приложения |
| Pure Surface | `#FFFFFF` | Карточки, сайдбар, шапка |
| Charcoal Ink | `#18181B` | Основной текст |
| Steel Secondary | `#71717A` | Подзаголовки, вторичный текст |
| Muted Slate | `#94A3B8` | Третичный, метки |
| Whisper Border | `rgba(226,232,240,0.5)` | Рамки |
| Diffused Shadow | `0 20px 40px -15px rgba(0,0,0,0.05)` | Elevation |
| **Emerald Signal** | `#10B981` | Primary CTA, активная навигация, онлайн, успех |

Запрещено: чистый `#000`, неоновые фиолетовые градиенты, второй конкурирующий акцент (синий как бренд убран в пользу emerald).

## 3. Typography

- **Display / UI:** Outfit (Google Fonts), weight 500–700, `letter-spacing: -0.025em` на крупных заголовках.
- **Body:** Outfit 400, `line-height` 1.65 для длинных подзаголовков.
- **Mono:** JetBrains Mono — ID, суммы в таблицах, маски карт.

Inter не используется. Серифы в дашборде не применяются.

## 4. Components

- **Карточки:** `border-radius` ~2rem, фон белый, whisper border, diffused shadow. Hover — лёгкое усиление тени, без glow.
- **Кнопки primary:** заливка Emerald Signal, текст белый; active: лёгкий `scale(0.98)`.
- **Поля ввода:** focus ring 2px emerald с прозрачностью.
- **Навигация:** светлый вертикальный rail, активный пункт — emerald-50 фон + emerald-600 полоса слева.
- **Таблицы:** шапка на светло-сером градиенте; строки с hover `slate-50`.

## 5. Motion (реализация в коде)

- Пульс «Live» только на `transform`/`opacity`-совместимых элементах; уважать `prefers-reduced-motion`.
- Пружинные переходы по возможности 200ms ease на интерактивах.

## 6. Блок для промптов Stitch (копировать в generate_screen_from_text)

```
DESKTOP web app, Russian B2B operations dashboard "AquaLedger" — vending water CRM.

DESIGN SYSTEM:
- Platform: Web desktop-first, max content width ~1400px feel, generous padding.
- Canvas background: warm off-white #F9FAFB. Cards: pure white #FFFFFF.
- Text primary #18181B, secondary #71717A. Borders: 1px rgba(226,232,240,0.5).
- Single accent: Emerald #10B981 for active nav, primary buttons, online status, progress fills.
- Typography: Outfit sans clean geometric; monospace for IDs. No Inter. No purple gradients.
- Cards: large radius (~32px), soft shadow 0 20px 40px -15px rgba(0,0,0,0.05).
- Layout: left sidebar navigation (light), top search bar with glass blur, main content area with KPI cards and data tables.
- Atmosphere: premium, calm, financial-ops credible. No emojis, no filler "scroll to explore" copy.
```
