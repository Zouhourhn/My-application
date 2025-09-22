package com.interviewApp.interviewApp.controller;

import com.interviewApp.interviewApp.dtos.ApiResponse;
import com.interviewApp.interviewApp.dtos.MessageDto;
import com.interviewApp.interviewApp.repository.MessageRepository;
import com.interviewApp.interviewApp.services.MessageService;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/messages")
@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter
public class MessageController {
    @Autowired
    private MessageService messageService;

    @DeleteMapping("/{id}")
    public ApiResponse delete(@PathVariable Long id){
        return ApiResponse.builder()
                .data(messageService.delete(id))
                .status(HttpStatus.OK)
                .code(HttpStatus.OK.value())
                .message("Message deleted successfully")
                .build();
    }

    @DeleteMapping("/conversation/{conversationId}")
    public ApiResponse findByConversation(@PathVariable Long conversationId){
        return ApiResponse.builder()
                .data(messageService.findByConversation(conversationId))
                .status(HttpStatus.OK)
                .code(HttpStatus.OK.value())
                .message("Message retrieved successfully")
                .build();
    }
}
