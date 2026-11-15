# Configuration {#Config}

## `config.yml`{#config.yml}
Inside this file, you can find... Configuration for plugin? XD  
```yml
config-version: 6 # DO NOT CHANGE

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
  
  # Enables some experiments like .json for chats or databases for mutes.
  experiments:
    mentions: true
    jsonForChats: true
  deprecations:
    ymlForMute: true
# ...other sections...
```
## `options` section.{#config.yml/options}
```yml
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
  
  # Enables some experiments like .json for chats or databases for mutes.
  experiments:
    mentions: true
    jsonForChats: true
  deprecations:
    ymlForMute: true
```
Here, we can found options for language, logging and default chat. Also, here you can see experiments. We return to this sub-section later.  
* `language` - Allows to change language for plugin.
* `enable-logging` - Enables logging of EVERY chat to console.
* `default` - chat, that will be used by default.
* `save-internal-chats` - If enabled (true), internal (global, local, business, etc.) chats will saved.
* `broadcast-cooldown` - Time in seconds, that will blocks broadcast for 1 people for that time.
* `chat-default-cooldown` - Cooldown for chats by default.
## `chats` section.{#config.yml/chats}
Here you can change or add chats and settings. As example, we use global, and admin chats.
```yml
# ... other sections ...
chats:
  global:
    template: "global.yml" # Template for global chat. You can use formats like json (WIP)
    prefix: "!" # Prefix for use global chat. By default, and most popular — "!".
    radius: -1 # If -1 or 0 — global.
    perm: "" # If not set or just empty, will allow everyone to use this chat
  local:
    template: "local.yml" # Template for local chat.
    prefix: "" # Not set cause isn't need.
    radius: 100
  whisper:
    template: "whisper.yml"
    prefix: ["*", "_", "~"] # Supports aliases
    radius: 10
    perm: "" # If not set or just empty, will allow everyone to use this chat
  # Example chat with perms - Admin chat.
  #admin:
  #  template: "admin.yml"
   # prefix: [":", "^"]
   # perm: "lazychat.admin" # Able for set perm for chat. If not set, perm will be = none.
    # If player do not have perm — He cannot read and send messages in this chat. If he try — in chat will send only text with prefix that DO NOT work.
  # Example chat - Business chat.
  #business:
  #  template: "business.json"
  #  prefix: ["$", ";"]

# ... other sections ...
```
### global{#config.yml/chats/global}
* `template` - Plugin uses "templates" system, that allows to better manage chats. Requres to set file name from `/templates` folder inside plugin folder
* `prefix` - symbol/word that allows to use chat. In this case
* `radius` - radius (in blocks), on that your message will sent. In this case - `-1`, will sent message to global chat.
### whisper{#config.yml/chats/whisper}
* `prefix` - also, you can make aliases (or list of variations of prefix)
### admin{#config.yml/chats/admin}
* `perm` - permission, that will allows to use chat. If not set - everyone can use this chat. Else, they need to have special permission. Recomended to restart server after change this parametr
## `blacklist` section{#config.yml/blacklist}
In this section you can made global blacklist. Like dissallow specify tags. Also, you can disable using MM for signs and MM using in chat by player ever.
```yml
# ... other sections
blacklist:
  chat:
    minimessage: false # Disables able for players for use any minimessage tags. By default, colors enabled (or in other words on false).
    gradients: false # Disables able for players for use gradients. By default, gradients enabled (or in other words on false).
    tags: # Disables custom (and not only) tags.
      - newline
      - obf
      - hover
      - lang
      - tr
      - translate
      - font
      - selector
      - score
      - nbt
      - sprite
      - click
  signs: false # Disables able for players for use MiniMessage on signs. By default, enabled (or in other words on false).
```

## Options sub-sections
But what about `deprecations`, `experiments` and `ban-words`?

### <Badge type="tip" text="^2.9"/> `ban-words`
```yml
  ban-words:
    type: replacement # There three settings of this option. replacement — replaces word in message to >-< (can be configured in language file); cancel — cancels send of message; nothing — literally do nothing
    send-message: true # Sends message to player when player want use banned word
```
This section allows to ban some words in chat and it have three modes.  
How to change words that will be filtered? Let's open `LazyChat-M/data/ban-words.yml`
```yml
words:
 - nigga
```
Let's see:
* `words` — Root of file. Required by Paper API.
  * and... ahem... `- nigga` (SOSORRY D:)

You can add ANYTHING to this place, and if it will be found — plugin will restrict message (if your type is `replacement` or `cancel`)  

**Modes of filter**
* `replacement` — replaces banned word(s) in message
* `cancel` — just cancels the message
* `nothing` — literraly do nothing with message.

### `experiments`
```yml
  # Enables some experiments like .json for chats.
  experiments:
    mentions: false #2.9
    jsonForChats: false 
```
So, how you can see — it's have two options. This is experiments that I don't want to enable by default because of it may be bad and/or broken :<
* `experiments` — Root of it sub-section
  * <Badge type="tip" text="^2.9"/> `mentions` — If type to chat "@Player" player with that nickname will got message to hotbar and will heard sound.
  * `jsonForChats` — If it's enabled, you will able to use `JSON` for chat templates (more at [Templates](./chats/templates.md))
### <Badge type="tip" text="^2.9"/> `deprecations` 
```yml
  deprecations:
    ymlForMute: false
```
It was created for compatibility with 2.8. If disabled — plugin will use databases for mutes