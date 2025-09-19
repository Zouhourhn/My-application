package com.interviewApp.interviewApp.dtos;

import com.interviewApp.interviewApp.entities.Category;
import lombok.*;

import java.time.LocalDateTime;
import java.util.List;

@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter
@Builder
public class OfferWithApplicationsDto {
    private Long id;
    private String title;
    private String description;
    private UserDto recruteur;
    private List<CompetenceDto> competences;
    private Category category;
    private boolean available;
    private List<ApplicationDto> applications;
    private LocalDateTime createdAt;
}
