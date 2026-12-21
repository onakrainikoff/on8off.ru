# on8off.ru

Site: https://on8off.ru

## Commands

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run dev:network`     | Starts dev server on local network               |
| `npm run sync`            | Generates TypeScript types for all Astro modules.|
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run preview`         | Preview your build locally, before deploying     |
| `npm run preview:network` | Starts preview server on local network           |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `npm run astro -- --help` | Get help using the Astro CLI                     |
| `npm run lint`            | Run ESLint                                       |
| `npm run lint:fix`        | Auto-fix ESLint issues                           |


## How to add content

- Add Project and Sample: `src/content/projects/*.md` and `src/content/samples/*.md`

```
---
title: "Название проекта или примера"
summary: "Короткое описание в 1–2 предложения для карточки в списке"
date: "Dec 21 2026"
draft: false
tags:
  - Java
  - Spring Boot
  - Elasticsearch
demoUrl: "https://..." # Опционально: ссылка на демо или статью
repoUrl: "https://github.com..." # Опционально: ссылка на исходный код
---

Подробное описание, архитектура и фрагменты кода...
```

- Add Post: `src/content/blog/*.md` 

```
---
title: "Заголовок статьи"
summary: "Краткий анонс статьи для карточки и мета-описания"
date: "Dec 21 2026"
draft: false
tags:
  - DevOps
  - CI/CD
---

Основной текст публикации...
```

##  Docs

- [Markdown in Astro](https://docs.astro.build/en/guides/markdown-content/) 
- [Content collections](https://docs.astro.build/en/guides/content-collections/)
- [astro-sphere](https://github.com/markhorn-dev/astro-sphere)


## License

MIT