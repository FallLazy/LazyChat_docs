import { defineConfig } from 'vitepress'

export const uk = defineConfig({
    lang: 'uk-UA',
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
)