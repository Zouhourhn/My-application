package com.interviewApp.interviewApp.dtos;

import com.interviewApp.interviewApp.entities.Reclamation;
import lombok.*;

import java.time.LocalDateTime;

@Builder
@NoArgsConstructor
@AllArgsConstructor
@Getter @Setter
public class ReclamationDto {
    private Long id;
    private String content;
    private String title;
    private UserDto user;
    private LocalDateTime createdAt;
    private String type;
    private String status;


    public static ReclamationDto fromEntity(Reclamation reclamation) {
        return ReclamationDto.builder()
                .id(reclamation.getId())
                .content(reclamation.getContent())
                .user(UserDto.fromEntity(reclamation.getUser()))
                .createdAt(reclamation.getCreatedAt())
                .type(reclamation.getType())
                .status(reclamation.getStatus())
                .title(reclamation.getTitle())
                .build();
    }
}
