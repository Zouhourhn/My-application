package com.interviewApp.interviewApp.dtos;

import com.interviewApp.interviewApp.entities.Competence;
import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;
import java.util.List;

@Builder
@Data
public class CompetenceDto {

    private Long id;
    private String title;
    private LocalDateTime createdAt;

    public static CompetenceDto fromEntity(Competence competence) {
        return CompetenceDto.builder()
                .id(competence.getId())
                .title(competence.getTitle())
                .createdAt(competence.getCreatedAt())
                .build();
    }

//    public static Curriculum toEntity(CurriculumDto curriculumDto) {
//        Curriculum curriculum = new Curriculum();
//        curriculum.setId(curriculumDto.getId());
//        curriculum.setUrl(curriculumDto.getUrl());
//        curriculum.setTitle(curriculumDto.getTitle());
//        curriculum.setVisibility(curriculumDto.isVisibility());
//        curriculum.setUser(curriculumDto.get);
//        return curriculum;
//    }
}
