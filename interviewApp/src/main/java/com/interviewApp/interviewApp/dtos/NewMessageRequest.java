package com.interviewApp.interviewApp.dtos;

import lombok.*;

@Builder
@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter
public class NewMessageRequest {
    private Long senderId;
    private Long conversationId;
    private String content;
}
