package com.interviewApp.interviewApp.dtos;

import com.interviewApp.interviewApp.entities.Message;
import lombok.*;

import java.time.LocalDateTime;

@Builder
@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter
public class MessageDto {
    private Long id;
    private String content;
    private UserDto sender;
    private LocalDateTime createdAt;


    public static MessageDto fromEntity(Message message) {
        return MessageDto.builder()
                .id(message.getId())
                .sender(UserDto.fromEntity(message.getSender()))
                .content(message.getContent())
                .createdAt(message.getCreatedAt())
                .build();
    }
}
