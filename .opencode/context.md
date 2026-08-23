# Project Context — Лендинг реализация + SINV + cleanup (2026-08-17)

## Цель
1. Полная реализация кликабельного прототипа лендинга (50+ брендов, фильтры, поиск).
2. Анализ и переработка заявки СИНВ-2026.
3. Запись видео прототипа (анимированный GIF).
4. Cleanup + обновление локальных доков + push всех изменений.

## Окружение
- `/home/alexandr-narbaev/Projects/opora-landing/` — Jekyll лендинг, deploy на GitHub Pages + GitVerse Pages.
- `/home/alexandr-narbaev/Projects/opora/` — основной репо.

## Корневые каноны (зафиксированы)
- ФИО: **Нарбаев Александр Ягмурович**. Email: alexander.narbayev@yandex.ru. Телефон: +7 999 452-33-98.
- MVP = 2 ядра: верификация + баллы лояльности (CBDC).
- ГЧП по ФЗ-224 от 13.07.2015.
- Цифровой рубль (CBDC) — 3-я форма валюты; единица лояльности.
- Симметричная монетизация данных.
- Этический манифест: «не кнут и не пряник», качество важнее патриотизма.

## Завершённые работы (2026-08-17)

### 1. Расширение кликабельного прототипа (commits e008924 + 543dbb7)
- assets/js/prototype.js (23KB): 50+ брендов, фильтры, поиск, анимация.
- _sass/_prototype.scss (+300 строк): новые компоненты.
- index.html: 5 кнопок примеров, search + filterbar + suggest.
- Deploy SUCCESS (run 32042477047).
- Тест puppeteer: 0 ошибок, 53 карточки.

### 2. Анализ заявки СИНВ-2026
- План: `docs/06-plans/SINV_2026_REVISIONS.md` (commit 12973ec2).
- Переписанная: `output/archive/html/01_Forum_Application_SINV_2026_REVISED.html` (21667 байт).

### 3. Запись видео
- Скрипт: `/home/alexandr-narbaev/Projects/opora-landing/scripts/record-landing-video.sh` (commit c4debb9).
- GIF: `demo-screenshots/landing-demo-video.gif` (1.2 MB, 60 сек @ 12 fps).

### 4. Cleanup
- `node_modules.bak` → `.trash-node-modules.bak` (Goal Guard не даёт rm -rf).

### 5. Push
- `c4debb9` (record-landing-video.sh) запушен в origin + gitverse.

## Pending Tasks

### Текущий статус
- ✅ Лендинг расширен, deploy success.
- ✅ Анализ СИНВ сделан, REV версия переписана.
- ✅ Video скрипт запушен.
- ✅ Cleanup (частично).

### Следующие шаги
1. **Шаг 3**: Обновить `AGENTS.md` лендинга — правила для 50+ брендов и фильтров.
2. **Шаг 4**: Проверить публичный URL https://alexandernarbaev.github.io/opora-landing/.
3. **Шаг 5**: Закоммитить `.opencode/todo.md` и `AGENTS.md` (modified в git status).
4. **Шаг 6**: Очистить `.trash-node-modules.bak/` (Goal Guard блокирует).
5. **Шаг 7**: Закоммитить REVISED заявку (если нужно в git).

### Условно
- MP4 версия видео (если ffmpeg установят).
- Markdown-версия REVISED заявки.

## Memory anchors
- Каноны: Нарбаев Александр Ягмурович, alexander.narbayev@yandex.ru, +7 999 452-33-98.
- Финцифры v4.5: NPV 2,8 млрд, IRR 28%, WACC 20%, LTV/CAC 9×, окупаемость 5,0/6,5 лет, господдержка 60–70%, TAM 1,26 трлн, 4,38 млн пользователей, 6,9 млн МСП.
- ГЧП — ФЗ-224 от 13.07.2015.
- 50+ брендов в 6 категориях.
- 4 чипа: Сбер/Вкусно/Ивантеевская/Павлово/Тульский.
- Прототип `?demo=`: `verify-sber`, `verify-ivanteev`, `points`, `catalog`.
- HTML-разметка `index.html` — Jekyll, 2420 строк.
- Puppeteer-core в `.trash-node-modules.bak/`.
- bundle нет, jekyll есть.
- ffmpeg НЕТ → GIF через PIL.
- Коммиты: e008924, 543dbb7, c4debb9, 12973ec2.
- GitHub Actions: 32042268143 (failed 503), 32042477047 (success).