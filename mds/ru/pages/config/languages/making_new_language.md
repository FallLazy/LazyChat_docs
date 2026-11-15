# Создание своего собственного языка для плагина. {#Creating-Language}

Как базу для языка, вы можете использовать это.
```yml
broadcast:
  command:
    usage: ""
  messages:
    new-broadcast: ""
    broadcast-by: ""

mute:
  command:
    usage: ""
    set_time: ""
    unknown_format: ""
  messages:
    muted: ""
    yj_muted: ""
    you_muted: ""
    unmuted: ""
    yj_unmuted: ""

lazychat:
  messages:
    cannot_use: ""
    usage: ""
    info: ""
    reload:
      reloading: ""
      success: ""
      error: ""

other:
  ofp: ""
  CUNT_cause_DNHP: ""
  CSEM: ""
  not-enough-rights: ""
  not-enough-rights-cmd: ""
  cooldown: ""
  no-reason: ""
  you-mentioned: ""
  banned-word: ""
  ban-word-replacement: ""
```

Из-за некоторых сокращений, могут возникнуть некоторые проблемы, тут их "переводы"
| Кратко | Полная |
| :--: | :--: |
| ofp | Только для игроков |
|CUNT_cause_DNHP| Нельзя использовать некоторые теги из-за нехватки прав |
|CSEM|Вы не можете отправить пустое сообщение|
|yj|Вы только что ...|