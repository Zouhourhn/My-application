package com.interviewApp.interviewApp.dtos;

import com.interviewApp.interviewApp.entities.Category;
import com.interviewApp.interviewApp.entities.Offre;
import lombok.*;

import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class OffreDto {
    private Long id;
    private String title;
    private String description;
    private UserDto recruteur;
    private List<CompetenceDto> competences;
    private Category category;
    private boolean available;
    private List<UserDto> candidats;

    public static OffreDto fromEntity(Offre offre) {
        return OffreDto.builder()
                .id(offre.getId())
                .title(offre.getTitle())
                .description(offre.getDescription())
                .competences(offre.getCompetences().stream().map(CompetenceDto::fromEntity).toList())
                .category(offre.getCategory())
                .recruteur(UserDto.fromEntity(offre.getRecruteur()))
                .available(offre.isAvailable())
                .candidats(offre.getCandidats().stream().map(UserDto::fromEntity).toList())
                .build();
    }
}
