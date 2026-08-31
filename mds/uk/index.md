---
# https://vitepress.dev/reference/default-theme-home-page
layout: home
hero:
  name: "LazyChat - Документація"
  tagline: "Швидкий, легкий плагін з відкритим вихідним кодом, що додає систему чату :3"
  image: 
    light: /Logo_black.svg
    dark: /Logo.svg
  actions:
    - theme: brand
      text: Конфігурація
      link: uk/pages/versions/Modern/2.8/config/setup
    #- theme: alt
    #  text: API
    #  link: /pages/api
features:
  - title: Оголошення, чат і таблички
    details: Плагін дозволяє використовувати MiniMessage у чатах. Лол, це був чат, а не підтримка MM взагалі скрізь.
  - title: Мути
    details: Ви можете замутити людину, яка порушує правила вашого сервера і вона не зможе писати взагалі ніде на сервері
---

***Документація була зроблена ТІЛЬКИ для плагіна MODERN.**

## 

![visitors](https://laobi.icu/badge?page_id=FallLazy.LazyChat_docs&left_text=%D0%92%D1%96%D0%B4%D0%B2%D1%96%D0%B4%D1%83%D0%B2%D0%B0%D0%BD%D1%8C&right_color=%23c54ef8&logo=github&radius=0&height=25)

[![Modrinth Downloads](https://img.shields.io/modrinth/dt/lazychat?style=for-the-badge&logo=modrinth&logoColor=rgb(0%2C%20255%2C%200))](https://modrinth.com/plugin/lazychat)[![Spiget Downloads](https://img.shields.io/spiget/downloads/130059?style=for-the-badge&logo=spigotmc)](https://www.spigotmc.org/resources/lazychat.130059/)

## 

<script setup>
    import {
        VPTeamPage,
        VPTeamPageTitle,
        VPTeamMembers
    } from 'vitepress/theme'

    const members = [
        {
            avatar: 'https://i.ibb.co/PvP4s1Z5/laz-ava.jpg',
            name: 'FallLazy',
            title: 'Творець плагіна',
            desc: 'Також, перекладач на Англійську та Російську мови'
        },
        {
            avatar: 'https://i.ibb.co/wFmHfL3D/klliko-ava.jpg',
            name: 'Klliko',
            title: 'Перекладач плагіна та документації на Українську',
            desc: 'Вона дуже сильно допомогла з плагіном :3'
        }
    ]
</script>

<VPTeamPage>
    <VPTeamPageTitle>
        <template #title> Команда LazyChat </template>
        <template #lead>
        Ми робимо LazyChat для вас
        </template>
    </VPTeamPageTitle>
    <VPTeamMembers :members />
</VPTeamPage>