# Installation {#Installation}
## Downloading plugin {#Download}

1. Select version of plugin that you're need:

| Version | Type | Config version | Supported? |
| :---: | :---: | :---: | :---: |
| 2.11.x | Modern | 7 | Absolutely |
| 2.10.x | Modern | 6 | Bug-fixes only |
| 2.8 | Modern | 5 | Not |
| 2.7 and lower | Legacy | 4 and lower | Absolutely not |

2. Download plugin from one of two places. [Modrithth](https://modrinth.com/plugin/lazychat) or [SpigotMc](https://www.spigotmc.org/resources/lazychat.130059/).
3. Found it inside download folder
4. Copy it to `plugins` folder of your server
5. Restart your server or enable plugin via PlugmanX
## Base setup {#Base-setup}
Found inside `plugins` folder `LazyChat-M`. Then, open `config.yml`  
Find `languge` inside `options` and change language to you prefer. Done!
```yml
config-version: 7 # DO NOT CHANGE

#  @      @@@  @@@@@ @   @  @@@  @   @  @@@  @@@@@            @   @  @@@  @@@@  @@@@@ @@@@  @   @
#  @     @   @    @   @ @  @     @   @ @   @   @              @@ @@ @   @ @   @ @     @   @ @@  @
#  @     @@@@@   @     @   @     @@@@@ @@@@@   @      @@@@    @ @ @ @   @ @   @ @@@@  @@@@  @ @ @
#  @     @   @  @      @   @     @   @ @   @   @              @   @ @   @ @   @ @     @  @  @  @@
#  @@@@@ @   @ @@@@@   @    @@@  @   @ @   @   @              @   @  @@@  @@@@  @@@@@ @   @ @   @

options:
  language: English # Available: English, Russian, Ukrainian
  enable-logging: true # Enables logging to console.
  default: local # Chat that will be used by default
  save-internal-chats: true # Saves internal chats (or in other words chats, that included inside plugin).
  broadcast-cooldown: 70 # Cooldown in seconds. Used for guys cannot to spam with broadcasts
  chat-default-cooldown: 1 # Cooldown in seconds. Needed for remove spam. But, in every internal chat (global.yml etc.) uses their own cooldown

  ban-words:
    type: replacement # There three settings of this option. replacement — replaces word in message to >-< (can be configured in language file); cancel — cancels send of message; nothing — literally do nothing
    send-message: true # Sends message to player when player want use banned word

  # Enables some experiments like .json for chats.
  experiments:
    jsonForChats: false
    mentions:
      enabled: false
      sound: "entity.experience_orb.pickup"
      allow-to-self: false # Allows to mention self in message
  # Deprecated functional of plugin
  deprecations:
    ymlForMute: false
```