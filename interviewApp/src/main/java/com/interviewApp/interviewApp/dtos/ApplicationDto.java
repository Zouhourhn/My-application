package com.interviewApp.interviewApp.dtos;

import com.interviewApp.interviewApp.entities.Application;
import lombok.*;

import java.time.LocalDateTime;

@Builder
@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter
public class ApplicationDto {
    private Long id;
    private UserDto user;
    private LocalDateTime createdAt;
    private String status;
    private OffreDto offre;
    private String comment;
    private CurriculumDto curriculum;



    public static ApplicationDto fromEntity(Application application){
        return ApplicationDto.builder()
                .id(application.getId())
                .user(UserDto.fromEntity(application.getUser()))
                .createdAt(application.getCreatedAt())
                .status(application.getStatus())
                .offre(OffreDto.fromEntity(application.getOffre()))
                .comment(application.getComment())
                .curriculum(CurriculumDto.fromEntity(application.getCurriculum()))
                .build();
    }
}
