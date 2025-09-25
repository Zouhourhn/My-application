package com.interviewApp.interviewApp.services;

import com.interviewApp.interviewApp.dtos.AddEntretienRequest;
import com.interviewApp.interviewApp.dtos.ApplicationDto;
import com.interviewApp.interviewApp.dtos.EntretienDto;
import com.interviewApp.interviewApp.entities.Application;
import com.interviewApp.interviewApp.entities.Entretien;
import com.interviewApp.interviewApp.exception.EntityNotFoundException;
import com.interviewApp.interviewApp.exception.InvalidEntityException;
import com.interviewApp.interviewApp.repository.EntretienRepository;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter
public class EntretienService {
    @Autowired
    private EntretienRepository entretienRepository;
    @Autowired
    private ApplicationService applicationService;

    public List<EntretienDto> findAll(){
        return entretienRepository.findAll().stream().map(EntretienDto::fromEntity).toList();
    }

    public List<EntretienDto> findByRecruteur(Long recruteurId){
        return entretienRepository.findByRecruteur(recruteurId).stream().map(EntretienDto::fromEntity).toList();
    }

    public List<EntretienDto> findByUser(Long userId){
        return entretienRepository.findByUser(userId).stream().map(EntretienDto::fromEntity).toList();
    }
    public EntretienDto delete(Long id){
        Entretien entretien = entretienRepository.findById(id).orElseThrow(()->new EntityNotFoundException("Entretien not found"));
        entretienRepository.delete(entretien);
        return EntretienDto.fromEntity(entretien);
    }
    public EntretienDto findById(Long id){
        Entretien entretien = entretienRepository.findById(id).orElseThrow(()->new EntityNotFoundException("Entretien not found"));
        return EntretienDto.fromEntity(entretien);
    }
    public EntretienDto update(Long id, AddEntretienRequest request){
        Entretien entretien = entretienRepository.findById(id).orElseThrow(()->new EntityNotFoundException("Entretien not found"));
        entretien.setLieu(request.getLieu());
        entretien.setType(request.getType());
        entretien.setDate(request.getDate());
        entretien.setComment(request.getComment());
        Entretien savedEntretien = entretienRepository.save(entretien);
        return EntretienDto.fromEntity(savedEntretien);
    }

    public EntretienDto findByApplication(Long applicationId){
        Application application = applicationService.findById(applicationId);
        if(application == null){
            throw new EntityNotFoundException("Application not found");
        }
        return EntretienDto.fromEntity(entretienRepository.findByApplication(application.getId()));
    }
    public ApplicationDto create(AddEntretienRequest request){
        Application application = applicationService.findById(request.getApplicationId());
        //accept the application
        application.setStatus("Accepted");
        Application updated = applicationService.save(application);
        List<Entretien> exist = entretienRepository.findByApplicationAndUser(application.getId(), application.getUser().getId());
        if(!exist.isEmpty()){
            throw new InvalidEntityException(("A Interview already exist for this application"));
        }
        Entretien  entretien = new Entretien();
        entretien.setLieu(request.getLieu());
        entretien.setType(request.getType());
        entretien.setDate(request.getDate());
        entretien.setComment(request.getComment());
        entretien.setApplication(updated);
        Entretien savedEntretien = entretienRepository.save(entretien);
        return ApplicationDto.fromEntity(updated);
    }
}
