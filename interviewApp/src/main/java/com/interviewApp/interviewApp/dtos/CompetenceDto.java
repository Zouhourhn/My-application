package com.interviewApp.interviewApp.dtos;

import com.interviewApp.interviewApp.entities.Competence;
import lombok.Builder;
import lombok.Data;

@Builder
@Data
public class CompetenceDto {

    private Long id;
    private String title;

    public static CompetenceDto fromEntity(Competence competence) {
        return CompetenceDto.builder()
                .id(competence.getId())
                .title(competence.getTitle())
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
