package com.interviewApp.interviewApp.socket;

import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.SendTo;
import org.springframework.stereotype.Controller;

@Controller
public class MessageSocketController {

    // Messages sent from client to /app/hello
    @MessageMapping("/hello")
    @SendTo("/topic/greetings")
    public String index() {
        return "hello from socket";
    }
}
