package com.interviewApp.interviewApp.services;


import com.interviewApp.interviewApp.dtos.AddCurriculumRequest;
import com.interviewApp.interviewApp.dtos.CurriculumDto;
import com.interviewApp.interviewApp.entities.Competence;
import com.interviewApp.interviewApp.entities.Curriculum;
import com.interviewApp.interviewApp.entities.User;
import com.interviewApp.interviewApp.exception.EntityNotFoundException;
import com.interviewApp.interviewApp.repository.CompetenceRepository;
import com.interviewApp.interviewApp.repository.CurriculumRepository;
import com.interviewApp.interviewApp.repository.UserRepository;
import lombok.AllArgsConstructor;
import lombok.NoArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@AllArgsConstructor
@NoArgsConstructor
@Service
public class CurriculumService {

    @Autowired
    private CurriculumRepository curriculumRepository;
    @Autowired
    private UserRepository userRepository;
    @Autowired
    private CompetenceRepository competenceRepository;


    //this is a helper method
    public Curriculum getCurriculumById(Long id) {
        return curriculumRepository.findById(id).orElseThrow(()-> new EntityNotFoundException("Curriculum with this id not found"));
    }

    public CurriculumDto getCurriculumDtoById(Long id) {
        Curriculum curriculum = curriculumRepository.findById(id).orElseThrow(()-> new EntityNotFoundException("Curriculum with this id not found"));
        return CurriculumDto.fromEntity(curriculum);
    }

    public CurriculumDto create(AddCurriculumRequest request) {
        Curriculum curriculum = new Curriculum();
        curriculum.setUrl(request.getUrl());
        curriculum.setTitle(request.getTitle());
        curriculum.setVisibility(request.isVisibility());
        User user = userRepository.findById(request.getUserId()).orElseThrow(()->new EntityNotFoundException("User with this id not found"));
        curriculum.setUser(user);
        curriculumRepository.save(curriculum);
        return CurriculumDto.fromEntity(curriculum);
    }

    public CurriculumDto delete(Long id) {
        Curriculum curriculum = getCurriculumById(id);
        curriculumRepository.deleteById(id);
        return CurriculumDto.fromEntity(curriculum);
    }

    public CurriculumDto update(Long id, AddCurriculumRequest request) {
        Curriculum curriculum = getCurriculumById(id);
        curriculum.setVisibility(request.isVisibility());
        curriculum.setTitle(request.getTitle());
        curriculum.setUrl(request.getUrl());
        curriculumRepository.save(curriculum);
        return CurriculumDto.fromEntity(curriculum);
    }

    public CurriculumDto addCompetence(Long id, String newCompetence) {
        Curriculum curriculum = getCurriculumById(id);

        Competence competence = new Competence();
        competence.setTitle(newCompetence);
        competence.setCurriculum(curriculum); // establish relationship

        curriculum.getCompetences().add(competence); // add to the list

        curriculumRepository.save(curriculum); // cascades save to competence (if CascadeType.ALL is set)

        return CurriculumDto.fromEntity(curriculum);
    }

    public List<CurriculumDto> findByUser(Long userId) {
        return curriculumRepository.findByUser(userId).stream().map(CurriculumDto::fromEntity).toList();
    }

    public Curriculum save(Curriculum curriculum){
        return curriculumRepository.save(curriculum);
    }
}
