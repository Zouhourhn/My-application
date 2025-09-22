package com.interviewApp.interviewApp.controller;

import com.interviewApp.interviewApp.dtos.ApiResponse;
import com.interviewApp.interviewApp.dtos.NewMessageRequest;
import com.interviewApp.interviewApp.entities.ConversationDto;
import com.interviewApp.interviewApp.repository.ConversationRepository;
import com.interviewApp.interviewApp.services.ConversationService;
import lombok.AllArgsConstructor;
import lombok.NoArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;

@RestController
@AllArgsConstructor
@NoArgsConstructor
@RequestMapping("/api/v1/conversations")
public class ConversationController {
    @Autowired
    private ConversationService conversationService;

    @GetMapping("/{id}")
    public ApiResponse findById(@PathVariable Long id) {
        return ApiResponse.builder()
                .data(conversationService.findById(id))
                .status(HttpStatus.OK)
                .code(HttpStatus.OK.value())
                .message("Conversation retrieved successfully")
                .build();
    }

    @PostMapping("/messages/new")
    public ApiResponse findById(@RequestBody NewMessageRequest request) {
        return ApiResponse.builder()
                .data(conversationService.sendMessage(request))
                .status(HttpStatus.OK)
                .code(HttpStatus.OK.value())
                .message("Message sent successfully")
                .build();
    }

    @GetMapping("/user/{userId}")
    public ApiResponse findByUser(@PathVariable Long userId) {
        return ApiResponse.builder()
                .data(conversationService.findByUser(userId))
                .status(HttpStatus.OK)
                .code(HttpStatus.OK.value())
                .message("Conversation retrieved successfully")
                .build();
    }

    @GetMapping("/users/{user1Id}/{user2Id}")
    public ApiResponse findByUsers(@PathVariable Long user1Id, @PathVariable Long user2Id) {
        return ApiResponse.builder()
                .data(conversationService.findByUsers(user1Id, user2Id))
                .status(HttpStatus.OK)
                .code(HttpStatus.OK.value())
                .message("Conversation retrieved successfully")
                .build();
    }

    @DeleteMapping("/{id}")
    public ApiResponse delete(@PathVariable Long id) {
        return ApiResponse.builder()
                .data(conversationService.delete(id))
                .status(HttpStatus.OK)
                .code(HttpStatus.OK.value())
                .message("Conversation retrieved successfully")
                .build();
    }

    @PatchMapping("/{id}")
    public ApiResponse updateTitle(@PathVariable Long id, @RequestBody String title) {
        return ApiResponse.builder()
                .data(conversationService.updateTitle(id, title))
                .status(HttpStatus.OK)
                .code(HttpStatus.OK.value())
                .message("Conversation updated successfully")
                .build();
    }
}
