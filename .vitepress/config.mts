import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  srcDir: "mds",
  
  title: "LazyChat - Documentation",
  description: "LazyChat docs",
  base: "/LazyChat_docs/",
  themeConfig: {
    logo: {
      light: "/Logo_black.svg",
      dark: "/Logo.svg",
      alt: "LazyChat Logo"
    },
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Configuration', link: '/pages/config/setup'},
      //{ text: 'Translators', link: '/pages/translators page/translators'},
      // { text: 'API', link: '/pages/api/setup'}
    ],

    sidebar: {
      '/pages/config/': [
        {
          text: 'Setup',
          items: [
            { text: 'Installation', link: '/pages/config/setup' },
            { text: 'Configuration', link: '/pages/config/config' }
          ]
        },
        {
          text: 'Chats',
          items: [
            { text: 'Templates', link: '/pages/config/chats/templates'}
          ]
        }
      ],
    },

    footer: {
      message: 'Released under the MIT License. Made by LazyCato0o. Created with <a href="https://vitepress.dev/">VitePress</a>.',
      copyright: 'Copyright 2025-2026 LazyCato0o. Not affiliated with Mojang AB or Microsoft Corporation.'
    },
    docFooter: {
      prev: 'Previous',
      next: 'Next'
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/LazyCat0/LazyChat' },
      { icon: 'telegram', link: 'https://t.me/LazyPlugins_en'}
    ]
  },
  locales: {
    root: {
      label: 'English',
      lang: 'en'
    },
    ru: {
      label: 'Русский',
      lang: 'ru',
      link: '/ru/',
      themeConfig: {
        nav: [
          {text: 'Главная', link: '/ru/'},
          {text: 'Конфигурация', link: '/ru/pages/config/setup'},
          //{ text: 'Переводчики (СТРАНИЦА НА АНГЛИЙСКОМ)', link: '/pages/translators page/translators'},
        ],
        footer: {
          message: 'Выпущено по лицензии MIT. Создано LazyCato0o. Создано с помощью <a href="https://vitepress.dev/">VitePress</a>',
          copyright: '© LazyCato0o, 2025–2026. Не связано с Mojang AB или Microsoft Corporation.'
        },
        docFooter: {
          prev: 'Предыдущая',
          next: 'Следующая'
        },
        sidebar: [
          {
            text: 'Подготовка',
            items: [
                {text: 'Установка', link:'/ru/pages/config/setup'},
                {text: 'Конфигурация', link:'/ru/pages/config/config'}
            ]
          },
          {
            text: 'Чаты',
            items: [
                {text: 'Шаблоны', link:'/ru/pages/config/chats/templates'}
            ]
          }
        ]
        ,
        socialLinks: [
          { icon: 'github', link: 'https://github.com/LazyCat0/LazyChat' },
          { icon: 'telegram', link: 'https://t.me/LazyPlugins_ru'}
        ]
      }
    },
    uk: {
      label: 'Українська',
      lang: 'uk',
      link: '/uk/',
      themeConfig: {
        nav: [
          {text: 'Головна', link: '/uk/'},
          {text: 'Конфигурація', link: '/uk/pages/config/setup'},
          //{text: 'Перекладачі (СТОРІНКА АНГЛІЙСЬКОЮ)', link: '/pages/translators page/translators'}
        ],
        sidebar: [{
          text: 'Підготовка',
          items: [
              {text: 'Встановлення', link:'/uk/pages/config/setup'},
              {text: 'Конфігурація', link:'/uk/pages/config/config'}
          ]
        }],
        footer: {
          message: 'Випущено за ліцензією MIT. Створено LazyCato0o. Переклала klliko. Створено за допомогою <a href="https://vitepress.dev/">VitePress</a>',
          copyright: '© LazyCato0o, 2025–2026.. Не пов’язано з Mojang AB або Microsoft Corporation.'
        },
        docFooter: {
          prev: 'Попередня',
          next: 'Наступна'
        }
      }
    }
  }
})
