---
# https://vitepress.dev/reference/default-theme-home-page
layout: home

hero:
  name: "LazyChat - Документация"
  tagline: "Быстрый, лёгкий плагин с открытым исходным кодом добавляющий систему чата :3"
  image: 
    light: /Logo_black.svg
    dark: /Logo.svg
  actions:
    - theme: brand
      text: Конфигурация
      link: ru/pages/versions/Modern/2.8/config/setup
    #- theme: alt
    #  text: API
    #  link: /pages/api

features:
  - title: Объявления, чат и таблички
    details: Плагин позволяет использовать MiniMessage в чатах. Лол, это был чат, а не поддержка MM вообще везде.
  - title: Муты
    details: Вы можете замутить человека что нарушает правила вашего сервера и он не сможет писать вообще нигде на сервере
---
***Документация была сделана ТОЛЬКО для MODERN плагина.**
## 

![visitors](https://laobi.icu/badge?page_id=FallLazy.LazyChat_docs&left_text=%D0%9F%D0%BE%D1%81%D0%B5%D1%89%D0%B5%D0%BD%D0%B8%D0%B9&right_color=%23c54ef8&logo=github&radius=0&height=25)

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
            title: 'Разработчик, Java и Kotlin программист',
            desc: 'Создатель и владелец плагина, RU/EN переводчик документации и плагина'
        },
        {
            avatar: 'https://i.ibb.co/wFmHfL3D/klliko-ava.jpg',
            name: 'Klliko',
            title: 'Переводчик плагина (Укр)',
            desc: 'Она очень сильно помогла с плагином :3'
        }
    ]
</script>

<VPTeamPage>
    <VPTeamPageTitle>
        <template #title> Благодарности </template>
        <template #lead>
        Премного благодарим за помощь в создании LazyChat :3
        </template>
    </VPTeamPageTitle>
    <VPTeamMembers :members />
</VPTeamPage>