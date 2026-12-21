import type { Site, Page, Links, Socials } from "@types"

// Global
export const SITE: Site = {
  TITLE: "on8off",
  DESCRIPTION: "Добро пожаловать в мой личный блог о программировании!",
  AUTHOR: "Олег Накрайников",
}

// Blog Page
export const BLOG: Page = {
  TITLE: "Публикации",
  DESCRIPTION: "Статьи и заметки.",
}

// Projects Page 
export const PROJECTS: Page = {
  TITLE: "Проекты",
  DESCRIPTION: "Мои пет-проекты, опенсорс и коммерческие разработки.",
}

// Samples Page 
export const SAMPLES: Page = {
  TITLE: "Примеры",
  DESCRIPTION: "Сниппеты, шаблоны и рабочие примеры кода.",
}


// Search Page
export const SEARCH: Page = {
  TITLE: "Поиск",
  DESCRIPTION: "Поиск по публикациям, проектам и примерам.",
}

// Links
export const LINKS: Links = [
  { 
    TEXT: "Главная  ", 
    HREF: "/", 
  },
  { 
    TEXT: "Проекты", 
    HREF: "/projects", 
  },
  { 
    TEXT: "Примеры", 
    HREF: "/samples", 
  },
  { 
    TEXT: "Публикации", 
    HREF: "/blog", 
  },
]

// Socials
export const SOCIALS: Socials = [
  { 
    NAME: "Email",
    ICON: "email", 
    TEXT: "onakrainikoff@gmail.com",
    HREF: "mailto:onakrainikoff@gmail.com",
  },
  { 
    NAME: "Github",
    ICON: "github",
    TEXT: "onakrainikoff",
    HREF: "https://github.com/onakrainikoff"
  },
  { 
    NAME: "Telegram",
    ICON: "telegram",
    TEXT: "onakrainikoff",
    HREF: "https://t.me/onakrainikoff",
  },
  { 
    NAME: "Twitter",
    ICON: "twitter-x",
    TEXT: "onakrainikoff",
    HREF: "https://x.com/onakrainikoff",
  },
  { 
    NAME: "Habr",
    ICON: "habr", 
    TEXT: "onakrainikoff", 
    HREF: "https://habr.com/ru/users/onakrainikoff/articles/" 
  }
]

