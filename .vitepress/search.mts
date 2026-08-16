import {DefaultTheme} from 'vitepress'

export const search: DefaultTheme.Config['search'] = {
    provider: 'local',
      options: {
        locales: {
          root: {
            translations: {
              button: {
                buttonText: 'Search',
                buttonAriaLabel: 'Search'
              },
              modal: {
                noResultsText: 'No results found',
                resetButtonTitle: 'Reset',
                footer: {
                  selectText: 'Select',
                  navigateText: 'Navigate',
                  closeText: 'Close'
                }
              }
            }
          },
          ru: {
            translations: {
              button: {
                buttonText: 'Поиск',
                buttonAriaLabel: 'Поиск'
              },
              modal: {
                noResultsText: 'Результаты не найдены',
                resetButtonTitle: 'Сбросить',
                footer: {
                  selectText: 'Выбрать',
                  navigateText: 'Навигация',
                  closeText: 'Закрыть'
                }
              }
            }
          },
          uk: {
            translations: {
              button: {
                buttonText: 'Пошук',
                buttonAriaLabel: 'Пошук'
              },
              modal: {
                noResultsText: 'Результати не знайдено',
                resetButtonTitle: 'Скинути',
                footer: {
                  selectText: 'Вибрати',
                  navigateText: 'Навігація',
                  closeText: 'Закрити'
                }
              }
            }
          }
        }
      }
}