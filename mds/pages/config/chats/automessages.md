# Automatic messages <Badge type="tip" text="^2.9"/> {#Automessages}
## What is this?
Automatic messages — it's a messages that will sent once in setted seconds. There is example (`LazyChat-M/data/automessages.yml`)  
```yml
example-message:
  time: 120 # Time what message will send. In seconds
  message: "<gold>Hello world!</gold>"
  enabled: false # Will this message enabled?
```
If you take a look, you see about it's very simple and can be enabled/disabled and even configured.  
We can make our one.

```yml
our-awesome-messsage:
  time: 30
  message: "<b>Our own awesome and cool message!</b>"
  enabled: true
```
Look at it better:  
* `our-awesome-message` — Root of our message
    * `time` — Time, in that message will sent
    * `message` — Text of our message (MiniMessage can be used for text)
    * `enabled` — If it set to `true`, message will sent once in `time`. Else, it will never sent to chat.  
    
So, you're can make your own one!
