package com.interviewApp.interviewApp.services;


import com.interviewApp.interviewApp.dtos.AddCurriculumRequest;
import com.interviewApp.interviewApp.dtos.UserDto;
import com.interviewApp.interviewApp.entities.Curriculum;
import com.interviewApp.interviewApp.entities.User;
import com.interviewApp.interviewApp.exception.EntityNotFoundException;
import com.interviewApp.interviewApp.repository.CurriculumRepository;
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
    private UserService userService;


    public Curriculum getCurriculumById(Long id) {
        return curriculumRepository.findById(id).orElseThrow(()-> new EntityNotFoundException("Curriculum with this id not found"));
    }

    public Curriculum create(AddCurriculumRequest request) {
        System.out.println("Creating Curriculum");
        Curriculum curriculum = new Curriculum();
        curriculum.setUrl(request.getUrl());
        curriculum.setTitle(request.getTitle());
        curriculum.setVisibility(request.isVisibility());
        User user = UserDto.toEntity(userService.findById(request.getUserId()));
        curriculum.setUser(user);
        System.out.println(curriculum.getUser().getId());
        return curriculumRepository.save(curriculum);
    }

    public Curriculum delete(Long id) {
        Curriculum curriculum = getCurriculumById(id);
        curriculumRepository.deleteById(id);
        return curriculum;
    }

    public Curriculum update(Long id, AddCurriculumRequest request) {
        Curriculum curriculum = getCurriculumById(id);
        curriculum.setVisibility(request.isVisibility());
        curriculum.setTitle(request.getTitle());
        curriculum.setUrl(request.getUrl());
        curriculumRepository.save(curriculum);
        return curriculum;
    }

    public List<Curriculum> findByUser(Long userId) {
        return curriculumRepository.findByUser(userId);
    }
}
