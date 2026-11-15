import { defineConfig } from 'vitepress'

export const ru = defineConfig({
    lang: 'ru-RU',
    themeConfig: {
        nav: [
          {text: 'Главная', link: '/ru/'},
          {text: 'Настройка', link: '/ru/pages/config/setup'},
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
                {text: 'Шаблоны', link:'/ru/pages/config/chats/templates'},
                {text: 'Автоматические сообщения', link: '/ru/pages/config/chats/automessages'}
            ]
          },
          {
            text: 'Языки',
            items: [
                {text: 'Чтение языков по умолчанию', link:'/ru/pages/config/languages/languages_read'},
                {text: 'Добавление нового языка', link:'/ru/pages/config/languages/making_new_language'}
            ]
          }
        ]
      }
})