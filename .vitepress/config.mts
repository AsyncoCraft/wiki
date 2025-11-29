import { defineConfig } from 'vitepress';
import { nav, sidebar } from './navigations';

export default defineConfig({
  base: '/wiki/',
  srcDir: './docs',
  markdown: {
    container: {
      tipLabel: 'Подсказка',
      warningLabel: 'Предупреждение',
      dangerLabel: 'Важно',
      infoLabel: 'Информация',
      detailsLabel: 'Подробнее',
    },
  },
  lang: 'ru-RU',
  title: 'AsyncoCraft',
  description: 'AsyncoCraft — вики и гайды сервера',
  themeConfig: {
    editLink: {
      pattern: 'https://github.com/AsyncoCraft/wiki/edit/main/docs/:path',
      text: 'Предложить правку на GitHub',
    },
    lastUpdated: {
      text: 'Обновлено',
    },
    logo: '/logo.png',
    search: {
      provider: 'local',
      options: {
        locales: {
          root: {
            translations: {
              button: {
                buttonText: 'Поиск',
                buttonAriaLabel: 'Поиск',
              },
              modal: {
                displayDetails: 'Показать подробности',
                resetButtonTitle: 'Сбросить поиск',
                backButtonTitle: 'Назад',
                noResultsText: 'Ничего не найдено',
                footer: {
                  selectText: 'Выбрать',
                  selectKeyAriaLabel: 'Выбрать',
                  navigateText: 'Навигация',
                  navigateUpKeyAriaLabel: 'Вверх',
                  navigateDownKeyAriaLabel: 'Вниз',
                  closeText: 'Закрыть',
                  closeKeyAriaLabel: 'esc',
                },
              },
            },
          },
        },
      },
    },
    nav,
    sidebar,
    socialLinks: [
      { icon: 'telegram', link: 'https://t.me/AsyncoCraft' },
      { icon: 'github', link: 'https://github.com/AsyncoCraft' },
    ],
    outlineTitle: 'Содержание',
    lastUpdatedText: 'Обновлено',
    returnToTopLabel: 'Наверх',
    sidebarMenuLabel: 'Меню',
    darkModeSwitchLabel: 'Тема',
    docFooter: {
      prev: 'Предыдущая страница',
      next: 'Следующая страница',
    },
  },
  head: [
    [
      'link',
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&display=swap',
      },
    ],
    [
      'link',
      {
        rel: 'stylesheet',
        href: 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css',
      },
    ],
    ['link', { rel: 'icon', href: 'cube.png' }],
  ],
  cleanUrls: true,
});
