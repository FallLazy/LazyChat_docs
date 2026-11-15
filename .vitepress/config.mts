import { ru } from './locales/ru.mts'
import { uk } from './locales/uk.mts'
import { search } from './search.mts'
import { head } from './head.mts'
import { defineConfig } from 'vitepress'

export default defineConfig({ 
  lang: 'en-US',
  lastUpdated: true,
  head,
  title: "LazyChat - Documentation",
  description: "LazyChat documentation for configuration, setup, and usage.",
  base: "/LazyChat_docs/", 
  appearance: 'force-dark',
  srcDir: 'mds',
  

  themeConfig: {
    logo: {
      light: "/Logo_black.svg",
      dark: "/Logo.svg",
      alt: "LazyChat Logo"
    },
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Configuration', link: '/pages/config/setup'},
      // { text: 'API', link: '/pages/api/setup'}
    ],
    search: search,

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
            { text: 'Templates', link: '/pages/config/chats/templates'},
            { text: 'Automatic messages', link: '/pages/config/chats/automessages'},
          ]
        },
        {
          text: 'Languages',
          items: [
            { text: 'Reading of default language', link: '/pages/config/languages/languages_read'},
            { text: 'Adding a new language', link: '/pages/config/languages/making_new_language'},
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
      { icon: 'github', link: 'https://github.com/LazyCat0/LazyChat_docs'}
    ]
  },
  locales: {
    root: {
      label: 'English',
      lang: 'en'
    },
    ru: {
      label: 'Русский',
       link: '/ru/',
        ...ru
    },
    uk: {
      label: 'Українська',
      link: '/uk/',
      ...uk
    }
    
  }
} as any)
