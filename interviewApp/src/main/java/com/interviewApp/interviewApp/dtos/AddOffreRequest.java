package com.interviewApp.interviewApp.dtos;

import com.interviewApp.interviewApp.entities.Competence;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.List;

@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter
public class AddOffreRequest {
    private String title;
    private String description;
    private Long recruteurId;
    private Long categoryId;
    private List<Competence> competences;
}
