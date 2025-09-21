package com.interviewApp.interviewApp.dtos;

import lombok.*;

@Builder
@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter
public class NewMessageRequest {
    private Long sender;
    private String content;
}
