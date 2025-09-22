package com.interviewApp.interviewApp.socket;

import org.springframework.context.annotation.Configuration;
import org.springframework.messaging.simp.config.MessageBrokerRegistry;
import org.springframework.web.socket.config.annotation.*;

// web socket connections is handled
// by this class
@Configuration
@EnableWebSocketMessageBroker
public class WebSocketConfig implements WebSocketMessageBrokerConfigurer {

    @Override
    public void registerStompEndpoints(StompEndpointRegistry registry) {
        registry.addEndpoint("/ws")              // endpoint path
                .setAllowedOriginPatterns("*")  // allow cross-origin, restrict in prod
                .withSockJS();                  // fallback for browsers without WebSocket
    }

    @Override
    public void configureMessageBroker(MessageBrokerRegistry registry) {
        registry.enableSimpleBroker("/topic");             // server → client
        registry.setApplicationDestinationPrefixes("/app"); // client → server
    }
}
