# Конфигурация {#Config}
## `config.yml`{#config.yml}
Внутри этого файла вы можете найти... Настройки для плагина? XD  
```yml
config-version: 6 # DO NOT CHANGE - 2.9 config-version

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

  ban-words: # 2.9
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
## `options` секция.{#config.yml/options}
```yml
options:
  language: English # Available: English, Russian, Ukrainian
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
    mentions: true # 2.9
    jsonForChats: true
  deprecations: # 2.9
    ymlForMute: true # 2.9
```
Здесь находятся параметры языка, логирования и чата по умолчанию. Также здесь вы можете увидеть эксперименты. Мы вернемся к этому подразделу позже.  
* `language` — Позволяет изменить язык плагина.
* `enable-logging` — Включает логирование КАЖДОГО чата и сообщения в консоль.
* `default` — чат, который будет использоваться по умолчанию.
## `chats` секция.{#config.yml/chats}
Здесь вы можете изменить или добавить чаты и настройки. В качестве примера мы используем глобальный и админ-чат.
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
  #  prefix: ["\$", ";"]

# ... other sections ...
```
### global{#config.yml/chats/global}
* `template` — Плагин использует систему "шаблонов", которая позволяет лучше управлять чатами. Требуется указать имя файла из папки `/templates` внутри папки плагина.
* `prefix` — символ/слово, которое позволяет использовать чат. В данном случае.
* `radius` — радиус (в блоках), на который будет отправлено ваше сообщение. В данном случае — `-1`, сообщение будет отправлено в глобальный чат.
### whisper{#config.yml/chats/whisper}
* `prefix` — также вы можете сделать алиасы (или список вариантов префикса).
### admin{#config.yml/chats/admin}
* `perm` — право (permission), которое позволит использовать чат. Если не установлено — использовать этот чат могут все. В противном случае им необходимо иметь специальное право. Рекомендуется перезапустить сервер после изменения этого параметра.
## `blacklist` section{#config.yml/blacklist}
В этом разделе вы можете создать глобальный черный список. Например, запретить теги. Также вы можете отключить использование MM вообще.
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

## Подсекции опций
Но что насчёт `deprecations`, `experiments` и `ban-words`?

### <Badge type="tip" text="^2.9"/> `ban-words`
```yml
  ban-words:
    type: replacement # There three settings of this option. replacement — replaces word in message to >-< (can be configured in language file); cancel — cancels send of message; nothing — literally do nothing
    send-message: true # Sends message to player when player want use banned word
```
Эта секция позволяет фильтровать некоторые слова в чате и имеет 3 режима.  
Как изменить фильтруемые слова? Давайте откроем `LazyChat-M/data/ban-words.yml`
```yml
words:
 - nigga
```
Посмотрим:
* `words` — Корень файла. Требуется для работы Paper API.
  * и... кхм... `- nigga` (ПРОСТИТЕЕЕЕ D:)

Вы можете добавить ЧТО угодно и оно будет отбраковано (если ваш режим `replacement` или `cancel`)  

**Режимы фильтра**
* `replacement` — заменяет забаненно(ы)е слово(а) в сообщении
* `cancel` — просто отменяет сообщение
* `nothing` — ничего не делает с сообщением.

### `experiments`
```yml
  # Enables some experiments like .json for chats.
  experiments:
    mentions: false
    jsonForChats: false
```
Как вы можете увидеть, тут 2 опции. Это эксперименты которые я не хочу включать по умолчанию из-за того что они могут быть плохими и/или сломанными :<
* `experiments` — Корень подсекции
  * <Badge type="tip" text="^2.9"/> `mentions` — Если написать в чат "@Player" игрок с этим никнеймом получит сообщение в хотбар и услышит звук.
  * `jsonForChats` — Если включено, вы сможете использовать `JSON` для шаблонов сообщений (больше в [Шаблоны](./chats/templates.md))
### <Badge type="tip" text="^2.9"/> `deprecations`
```yml
  deprecations:
    ymlForMute: false
```
Это создано для совместимости 2.8. Если выключено — плагин будет использовать базы данных для мутов