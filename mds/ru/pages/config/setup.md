# Установка {#Installation}
## Скачивание плагина {#Download}
1. Скачайте плагин из одного из двух мест: [Modrinth](https://modrinth.com/plugin/lazychat) или [SpigotMc](https://www.spigotmc.org/resources/lazychat.130059/).
2. Найдите его в папке загрузок.
3. Скопируйте его в папку `plugins` вашего сервера.
4. Перезапустите сервер или включите плагин с помощью PlugmanX.
## Базовая настройка {#Base-setup}
Найдите внутри папки `plugins` папку `LazyChat-M`. Затем откройте `config.yml`.  
Найдите параметр `language` внутри секции `options` и измените язык на тот, который вы предпочитаете. Готово!
```yml
config-version: 6 # DO NOT CHANGE - 2.9 config-version

#  @      @@@  @@@@@ @   @  @@@  @   @  @@@  @@@@@            @   @  @@@  @@@@  @@@@@ @@@@  @   @
#  @     @   @    @   @ @  @     @   @ @   @   @              @@ @@ @   @ @   @ @     @   @ @@  @
#  @     @@@@@   @     @   @     @@@@@ @@@@@   @      @@@@    @ @ @ @   @ @   @ @@@@  @@@@  @ @ @
#  @     @   @  @      @   @     @   @ @   @   @              @   @ @   @ @   @ @     @  @  @  @@
#  @@@@@ @   @ @@@@@   @    @@@  @   @ @   @   @              @   @  @@@  @@@@  @@@@@ @   @ @   @

options:
  language: Russian # Available: English, Russian, Ukrainian
  enable-logging: true # Enables logging to console.
  default: local # Chat that will be used by default
  save-internal-chats: true # Saves internal chats (or in other words chats, that included inside plugin).
  broadcast-cooldown: 70 # Cooldown in seconds. Used for guys cannot to spam with broadcasts
  chat-default-cooldown: 1 # Cooldown in seconds. Needed for remove spam. But, in every internal chat (global.yml etc.) uses their own cooldown

  ban-words: # 2.9
    type: replacement # There three settings of this option. replacement — replaces word in message to >-< (can be configured in language file); cancel — cancels send of message; nothing — literally do nothing
    send-message: true # Sends message to player when player want use banned word
  
  # Enables some experiments like .json for chats or databases for mutes.
  experiments:
    mentions: true
    jsonForChats: true
  deprecations:
    ymlForMute: true
# ... other sections ...
```
