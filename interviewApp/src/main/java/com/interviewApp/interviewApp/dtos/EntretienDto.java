package com.interviewApp.interviewApp.dtos;

import com.interviewApp.interviewApp.entities.Application;
import com.interviewApp.interviewApp.entities.Entretien;
import lombok.*;

import java.time.LocalDateTime;

@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter
@Builder
public class EntretienDto {

    private Long id;
    private LocalDateTime date;
    private LocalDateTime createdAt;
    private String lieu;
    private String type;
    private String comment;
    private ApplicationDto application;


    public static EntretienDto fromEntity(Entretien entretien) {
        return EntretienDto
                .builder()
                .id(entretien.getId())
                .application(ApplicationDto.fromEntity(entretien.getApplication()))
                .lieu(entretien.getLieu())
                .type(entretien.getType())
                .createdAt(entretien.getCreatedAt())
                .comment(entretien.getComment())
                .date(entretien.getDate())
                .build();
    }
}
