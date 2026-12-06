# Опора — Презентационный лендинг

[![Deploy Jekyll to GitHub Pages](https://github.com/AlexanderNarbaev/opora-landing/actions/workflows/github-pages.yml/badge.svg)](https://github.com/AlexanderNarbaev/opora-landing/actions/workflows/github-pages.yml)

Лендинг национальной цифровой экосистемы **«Опора»** — платформы роста, доверия и кооперации российских брендов.

## Состояние проекта

Этот репозиторий содержит публичный лендинг и демонстрационные материалы на Jekyll. Описания модулей задают концепцию платформы. Дорожная карта показывает планы, а сценарии финансовой модели — прогнозы на основе допущений. Коммерческие результаты требуют отдельного подтверждения.

GitHub Pages публикует статический сайт. Локальная сборка описана ниже. Аналогичная публикация на GitVerse требует отдельной проверки. Лицензия на повторное использование материалов в этом репозитории не указана.

## О проекте

«Опора» — это модульная платформа на едином технологическом ядре: от каталога верифицированных брендов до AI-кооперации, биржи креаторов, краудфандинга и экспортного «единого окна».

## Технологии лендинга

- **Jekyll 3.10** — статический генератор (нативная поддержка GitHub Pages)
- **SCSS** — собственная система стилей (без jekyll-тем)
- **Inter** — фирменный шрифт (Google Fonts CDN)
- **GitHub Actions** — автоматический деплой на GitHub Pages
- **Пути для переносимости** — все пути относительные

## Брендбук

Вёрстка соответствует визуальным параметрам «Опоры»:

| Элемент | Значение |
|---------|----------|
| Акцентный | `#233370` — глубокий синий |
| Интерактив | `#2EC4B6` — бирюзовый |
| Успех | `#4CAF76` — зелёный |
| Текст | `#1A1A1A` / `#667085` |
| Фон карточек | `#F2F4F7` |
| Шрифт | Inter (Google Fonts) |

## Структура

```
opora-landing/
├── _config.yml              # Конфигурация Jekyll
├── Gemfile                   # Зависимости Ruby
├── _data/                    # Данные (YAML)
│   ├── navigation.yml        # Навигация
│   ├── modules.yml           # описание модулей
│   ├── scenarios.yml         # 8 сценариев финмодели
│   ├── roadmap.yml           # Дорожная карта
│   └── team.yml              # Команда
├── _includes/                # Переиспользуемые компоненты
│   ├── head.html
│   ├── header.html
│   ├── footer.html
│   └── icons/                # SVG-иконки модулей
├── _layouts/
│   └── default.html          # Основной макет
├── _sass/                    # SCSS (собственная система)
│   ├── _variables.scss
│   ├── _typography.scss
│   ├── _layout.scss
│   ├── _components.scss
│   ├── _hero.scss
│   ├── _problem.scss
│   ├── _modules.scss
│   ├── _financials.scss
│   ├── _roadmap.scss
│   ├── _team.scss
│   ├── _cta.scss
│   └── _responsive.scss
├── assets/
│   ├── css/main.scss         # Точка входа SCSS
│   └── images/
│       ├── logo.svg
│       └── favicon.svg
├── index.md                  # Главная (Hero→Проблема→Модули→Финансы→Roadmap→Команда→CTA)
├── modules.md                # Все модули с описаниями
├── investors.md              # Финмодель, 8 сценариев, инвестиционные показатели
├── contacts.md               # Контакты и форма связи
└── .github/workflows/
    └── github-pages.yml      # CI/CD деплой
```

## Локальный запуск

```bash
# Установка зависимостей
bundle install

# Запуск сервера разработки
bundle exec jekyll serve --livereload

# Сборка для продакшена
JEKYLL_ENV=production bundle exec jekyll build
```

Открыть: `http://localhost:4000`

## Деплой

Деплой автоматический — push в `main` → GitHub Actions собирает Jekyll → публикует на GitHub Pages.

URL: `https://alexandernarbaev.github.io/opora-landing/`

## Лицензия

Проект находится на стадии предзапуска. Все права защищены.

---

© 2026 АО «НП „Опора“». Москва.
