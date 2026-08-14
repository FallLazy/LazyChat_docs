# Templates {#Templates}
## What is 'template' in this plugin context? {#What-is}
Template - this is a special configuration file, that can be used for configure every chat without changes in global config.  
You can use `.yml` or `.json`. [*Second option is experimental, so, if you use it - you may see bugs.*](experimental-JsonForChat.md)  
## Modifing exists templates and creating your own {#Modify-And-Create}
For modify, we can use any file, in this example we're use one of defaults - `global.yml`  
```yml
config:
  # <prefix> - Prefix from LuckPerms, <suffix> - same, but with suffix
  # <nickname> - player nickname. <m> - message
  prompt: "<dark_gray>[<green>+</green>]</dark_gray> <prefix><reset><gold><nickname></gold><suffix> <gray> >>> <m><reset>"
blacklist:
  global: true #if set to false, plugin will read blacklist from this place. Else, it will read from config.yml
  # config:
  #   minimessage: false # Disables able for players for use minimessage. By default, set to false or Minimessage can be used.
  #   gradients: false # Disables able for players for use gradients. By default, disabled.
  #   tags: # Disables custom (and not only) tags.
  #     - newline
  #     - obf
 ```
As you can see, here we have `config` and `blacklist`. Every in their order.
Inside `config` we can see prompt for global chat. Inside it it's uses some custom prefixes - `<prefix>`, `<suffix>` (both from LuckPerms), `<nickname>` with player nickname and `<m>` with player message.  
For example we can try to change it to something like it
```yml
config:
  # <prefix> - Prefix from LuckPerms, <suffix> - same, but with suffix
  # <nickname> - player nickname. <m> - message
  prompt: "<dark_gray>[<green>GLOBAL</green>]</dark_gray> >>> <m><reset> - <prefix><reset><gold><nickname></gold><suffix>"
# ... other sections ...
```
Here we changed order, and inside game we see it:  
![IMAGE - BEFORE RELOAD ](/templates/image_before_reload.png)
Why? Because you need to reload plugin before see changes. We can do it with `/lc reload` (requires permission `l-chat.reload`)  
And after, we see it!
![IMAGE - RELOAD COMMAND AND NEW GLOBAL MESSAGE](/templates/image_after_reload.png)


# WIP