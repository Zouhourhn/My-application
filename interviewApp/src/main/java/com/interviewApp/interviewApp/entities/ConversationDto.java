package com.interviewApp.interviewApp.entities;

import com.interviewApp.interviewApp.dtos.MessageDto;
import com.interviewApp.interviewApp.dtos.UserDto;
import lombok.*;

import java.util.List;

@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter
@Builder
public class ConversationDto {
    private Long id;
    private String title;
    List<MessageDto> messages;
    List<UserDto>  participants;

    public static ConversationDto fromEntity(Conversation conversation) {
        return ConversationDto.builder()
                .id(conversation.getId())
                .title(conversation.getTitle())
                .messages(conversation.getMessages().stream().map(MessageDto::fromEntity).toList())
                .participants(conversation.getParticipants().stream().map(UserDto::fromEntity).toList())
                .build();
    }

}
