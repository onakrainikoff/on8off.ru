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

## Content collections
### Projects

- Projects: `src/content/projects`
- Samples: `src/content/samples`
- Posts: `src/content/blog`

## Content filelds
See [src/content/config.ts](src/content/config.ts)

### Example

```md
---
title: "Мой проект"
summary: "Проект посвящен"
date: "2026-01-01"
draft: false
tags:
- Java
- SpringBoot
demoUrl: https://astro-sphere-demo.vercel.app
repoUrl: https://github.com/markhorn-dev/astro-sphere
externalUrl:
---
```

##  Docs

- [Markdown in Astro](https://docs.astro.build/en/guides/markdown-content/) 
- [Content collections](https://docs.astro.build/en/guides/content-collections/)
- [astro-sphere](https://github.com/markhorn-dev/astro-sphere)


## License

MIT