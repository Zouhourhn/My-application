package com.interviewApp.interviewApp.services;


import com.fasterxml.jackson.databind.ObjectMapper;
import com.interviewApp.interviewApp.dtos.AddCurriculumRequest;
import com.interviewApp.interviewApp.dtos.CurriculumDto;
import com.interviewApp.interviewApp.entities.Curriculum;
import com.interviewApp.interviewApp.entities.User;
import com.interviewApp.interviewApp.exception.EntityNotFoundException;
import com.interviewApp.interviewApp.exception.InvalidEntityException;
import com.interviewApp.interviewApp.repository.CompetenceRepository;
import com.interviewApp.interviewApp.repository.CurriculumRepository;
import com.interviewApp.interviewApp.repository.UserRepository;
import lombok.AllArgsConstructor;
import lombok.NoArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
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

    private static final String UPLOAD_DIR = "uploads/";


    //this is a helper method
    public Curriculum getCurriculumById(Long id) {
        return curriculumRepository.findById(id).orElseThrow(()-> new EntityNotFoundException("Curriculum with this id not found"));
    }

    public CurriculumDto getCurriculumDtoById(Long id) {
        Curriculum curriculum = curriculumRepository.findById(id).orElseThrow(()-> new EntityNotFoundException("Curriculum with this id not found"));
        return CurriculumDto.fromEntity(curriculum);
    }

    public CurriculumDto create(String cvJson, MultipartFile  file) {
        try{
            ObjectMapper objectMapper = new ObjectMapper();
            AddCurriculumRequest request = objectMapper.readValue(cvJson, AddCurriculumRequest.class);
            Curriculum curriculum = new Curriculum();

            curriculum.setTitle(request.getTitle());
            curriculum.setVisibility(request.isVisibility());

            // Ensure upload directory exists
            File uploadDir = new File(UPLOAD_DIR);
            if (!uploadDir.exists()) {
                uploadDir.mkdirs();
            }

            // Save image file locally
            String fileName = System.currentTimeMillis() + "_" + file.getOriginalFilename();
            Path path = Paths.get(UPLOAD_DIR + fileName);
            Files.write(path, file.getBytes());
            curriculum.setFile(fileName);

            User user = userRepository.findById(request.getUserId()).orElseThrow(()->new EntityNotFoundException("User with this id not found"));
            curriculum.setUser(user);
            curriculumRepository.save(curriculum);
            return CurriculumDto.fromEntity(curriculum);
        }catch (Exception e){
            throw new InvalidEntityException(e.getMessage());
        }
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
        curriculumRepository.save(curriculum);
        return CurriculumDto.fromEntity(curriculum);
    }

    public List<CurriculumDto> findByUser(Long userId) {
        return curriculumRepository.findByUser(userId).stream().map(CurriculumDto::fromEntity).toList();
    }

    public Curriculum save(Curriculum curriculum){
        return curriculumRepository.save(curriculum);
    }
}
