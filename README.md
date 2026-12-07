# Вершина — доступный клининг в Ставрополе

Самостоятельный городской лендинг на React, Vite, TypeScript и Tailwind CSS.

## Публикация

- Домен: https://chisto26.ru/
- Репозиторий: https://github.com/radzun9080002222-ship-it/vershina026
- Публикация: GitHub Pages, workflow deploy-pages.yml из ветки `main`.
- CNAME, canonical, Open Graph, robots.txt и sitemap настроены на `chisto26.ru`.
- Текущее состояние DNS/SSL/аналитики — в начале MEMORY.md. Пока финальная проверка не завершена, рекламную готовность не считать подтверждённой.

## Запуск

```bash
pnpm install
pnpm run dev
pnpm run build
```

## Структура

- `src/data.ts` — контакты, тарифы, чек-листы, кейсы и FAQ.
- `src/components/` — секции страницы.
- `public/images/` — оптимизированные production-изображения.
- `source-assets/images/stavropol/` — исходные PNG городских изображений.
- `MEMORY.md` — принятые решения и правила продолжения работы.

Телефон, MAX, Telegram и WhatsApp общие с брендом «Вершина». Для Ставрополя нужны отдельные рекламный кабинет, счётчик Метрики и сайт в Яндекс Вебмастере; чужие счётчики и verification-файлы не используются. Не запускать рекламу до финальной проверки.
