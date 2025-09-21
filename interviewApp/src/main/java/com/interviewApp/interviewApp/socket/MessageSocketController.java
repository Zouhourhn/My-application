package com.interviewApp.interviewApp.socket;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class MessageSocketController {

    @GetMapping("/hello")
    public String index() {
        return "hello from socket";
    }
}
