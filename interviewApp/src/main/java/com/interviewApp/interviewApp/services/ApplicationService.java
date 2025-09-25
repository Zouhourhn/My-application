package com.interviewApp.interviewApp.services;

import com.interviewApp.interviewApp.dtos.ApplicationDto;
import com.interviewApp.interviewApp.dtos.ApplyApplicationRequest;
import com.interviewApp.interviewApp.entities.Application;
import com.interviewApp.interviewApp.entities.Curriculum;
import com.interviewApp.interviewApp.entities.Offre;
import com.interviewApp.interviewApp.entities.User;
import com.interviewApp.interviewApp.exception.EntityNotFoundException;
import com.interviewApp.interviewApp.exception.InvalidEntityException;
import com.interviewApp.interviewApp.repository.ApplicationRepository;
import com.interviewApp.interviewApp.repository.CurriculumRepository;
import com.interviewApp.interviewApp.repository.OffreRepository;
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
public class ApplicationService {

    @Autowired
    private ApplicationRepository applicationRepository;
    @Autowired
    private UserService userService;
    @Autowired
    private OffreRepository offreRepository;
    @Autowired
    private CurriculumRepository curriculumRepository;

    public Application findById(Long id) {
        return  applicationRepository.findById(id).orElseThrow(()->new EntityNotFoundException("Application not found"));
    }

    public ApplicationDto findDtoById(Long id) {
        Application application = applicationRepository.findById(id).orElseThrow(()->new EntityNotFoundException("Application not found"));
        return  ApplicationDto.fromEntity(application);
    }

    public List<ApplicationDto> findAll() {
        return applicationRepository.findAll().stream().map(ApplicationDto::fromEntity).toList();
    }

    public List<ApplicationDto> findByRecruteur(Long recruteurId) {
        return applicationRepository.findByRecruteur(recruteurId).stream().map(ApplicationDto::fromEntity).toList();
    }

    public List<ApplicationDto> findByOffer(Long offerId) {
        return applicationRepository.findByOffer(offerId).stream().map(ApplicationDto::fromEntity).toList();
    }

    public List<ApplicationDto> findByUser(Long userId) {
        return applicationRepository.findByUser(userId).stream().map(ApplicationDto::fromEntity).toList();
    }

    public List<Application> findEntityByUser(Long userId) {
        return applicationRepository.findByUser(userId);
    }

    public ApplicationDto create(ApplyApplicationRequest request){
        List<Application> applications = applicationRepository.findByOfferAndUser(request.getOfferId(), request.getUserId());
        if(!applications.isEmpty()){
            throw new InvalidEntityException("Your application is already saved");
        }
        Application application = new Application();
        User user = userService.findUserDtoById(request.getUserId());
        Offre offre = offreRepository.findById(request.getOfferId()).orElseThrow(()->new EntityNotFoundException("Offre not found"));
        application.setUser(user);
        application.setOffre(offre);
        application.setStatus("Pending");
        Curriculum curriculum = curriculumRepository.findById(request.getCvId()).orElseThrow(()->new EntityNotFoundException("Curriculum not found"));
        application.setCurriculum(curriculum);
        application.setComment(request.getComment());
        applicationRepository.save(application);
        return ApplicationDto.fromEntity(application);
    }

    public ApplicationDto deleteById(Long id) {
        Application application = findById(id);
        applicationRepository.delete(application);
        return ApplicationDto.fromEntity(application);
    }

    public Application save(Application application){
        return applicationRepository.save(application);
    }

    public ApplicationDto cancelSubscription(Long userId, Long offerId) {
        List<Application> applications = applicationRepository.findByOfferAndUser(offerId, userId);
        if(applications.isEmpty()){
            throw new EntityNotFoundException("Application not found");
        }
        Application application = applications.get(0);
        applicationRepository.deleteById(application.getId());
        return ApplicationDto.fromEntity(application);
    }

    public ApplicationDto decline(Long id) {
        Application application =  applicationRepository.findById(id).orElseThrow(()->new EntityNotFoundException("Application not found"));
        application.setStatus("Declined");
        applicationRepository.save(application);
        return ApplicationDto.fromEntity(application);
    }
}
