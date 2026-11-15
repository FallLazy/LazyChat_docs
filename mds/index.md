---
layout: home

hero:
  name: "LazyChat - Documentation"
  tagline: "Fast, lightweight and open-source chat-system plugin :3"
  image: 
    light: /Logo_black.svg
    dark: /Logo.svg
  actions:
    - theme: brand
      text: Configuration
      link: /pages/config/setup
    #- theme: alt
    #  text: API
    #  link: /pages/api/setup

features:
  - title: Broadcasts, signs and chat.
    details: The plugin allows you to use MiniMessage inside chats. Lol it was chat, not mm-provider.
  - title: Mutes
    details: Easily mute players who break your server rules to stop them from typing anywhere on the server.
---

***Documentation was made ONLY for MODERN plugin.**
## 

![visitors](https://laobi.icu/badge?page_id=FallLazy.LazyChat_docs&left_text=Visitors&right_color=%23c54ef8&logo=github&radius=0&height=25)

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
            title: 'Developer, Java&Kotlin programmer',
            desc: 'Creator of plugin, current owner, RU/EN docs and plugin translator'
        },
        {
            avatar: 'https://i.ibb.co/wFmHfL3D/klliko-ava.jpg',
            name: 'Klliko',
            title: 'Translator of plugin (Uk)',
            desc: 'She helped with translating LazyChat so much :3'
        }
    ]
</script>

<VPTeamPage>
    <VPTeamPageTitle>
        <template #title> Thanks </template>
        <template #lead>
        Thank you for helping with creating LazyChat :3
        </template>
    </VPTeamPageTitle>
    <VPTeamMembers :members />
</VPTeamPage>