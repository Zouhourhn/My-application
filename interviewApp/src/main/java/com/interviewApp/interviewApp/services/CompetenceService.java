package com.interviewApp.interviewApp.services;

import com.interviewApp.interviewApp.dtos.AddCompetenceRequest;
import com.interviewApp.interviewApp.dtos.CompetenceDto;
import com.interviewApp.interviewApp.dtos.CurriculumDto;
import com.interviewApp.interviewApp.entities.Competence;
import com.interviewApp.interviewApp.entities.Curriculum;
import com.interviewApp.interviewApp.exception.EntityNotFoundException;
import com.interviewApp.interviewApp.repository.CompetenceRepository;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter
@Service
public class CompetenceService {

    @Autowired
    private CompetenceRepository competenceRepository;
    @Autowired
    private CurriculumService curriculumService;

    @Autowired
    private UserService userService;

    //helper method
    public Competence getCompetenceById(Long id) {
        return competenceRepository.findById(id).orElseThrow(()->new EntityNotFoundException("Competence with this id not found"));
    }
    public List<CompetenceDto> getByCv(Long cvId) {
        return competenceRepository.findByCv(cvId).stream().map(CompetenceDto::fromEntity).toList();
    }


    public CompetenceDto getCompetenceDtoById(Long id) {
        return CompetenceDto.fromEntity(getCompetenceById(id));
    }

    public CompetenceDto update(Long id, String update){
        Competence competence = getCompetenceById(id);
        competence.setTitle(update);
        competenceRepository.save(competence);
        return CompetenceDto.fromEntity(competence);
    }

    public CompetenceDto delete(Long id){
        Competence competence = getCompetenceById(id);
        competenceRepository.deleteById(id);
        return CompetenceDto.fromEntity(competence);
    }

    public CompetenceDto create(AddCompetenceRequest request) {
        Curriculum curriculum = curriculumService.getCurriculumById(request.getCvId());

        Competence competence = new Competence();
        competence.setTitle(request.getTitle());
        competence.setCurriculum(curriculum); // establish relationship
        Competence savedCompetence = competenceRepository.save(competence);
        curriculum.getCompetences().add(savedCompetence); // add to the list

        curriculumService.save(curriculum); // cascades save to competence (if CascadeType.ALL is set)

        return CompetenceDto.fromEntity(savedCompetence);
    }
}
