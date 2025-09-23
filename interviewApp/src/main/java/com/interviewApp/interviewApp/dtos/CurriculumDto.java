package com.interviewApp.interviewApp.dtos;

import com.interviewApp.interviewApp.entities.Competence;
import com.interviewApp.interviewApp.entities.Curriculum;
import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;
import java.util.List;

@Builder
@Data
public class CurriculumDto {

    private Long id;
    private String title;
    private boolean visibility;
    private Long userId;
    private List<CompetenceDto> competences;
    private LocalDateTime createdAt;
    private String file;

    public static CurriculumDto fromEntity(Curriculum curriculum) {
        return CurriculumDto.builder()
                .id(curriculum.getId())
                .title(curriculum.getTitle())
                .visibility(curriculum.isVisibility())
                .userId(curriculum.getUser().getId())
                .competences(curriculum.getCompetences().stream().map(CompetenceDto::fromEntity).toList())
                .createdAt(LocalDateTime.now())
                .file(curriculum.getFile())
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
