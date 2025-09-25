package com.interviewApp.interviewApp.services;

import com.interviewApp.interviewApp.dtos.*;
import com.interviewApp.interviewApp.entities.*;
import com.interviewApp.interviewApp.exception.EntityNotFoundException;
import com.interviewApp.interviewApp.exception.InvalidEntityException;
import com.interviewApp.interviewApp.repository.CategoryRepository;
import com.interviewApp.interviewApp.repository.CompetenceRepository;
import com.interviewApp.interviewApp.repository.OffreRepository;
import jakarta.transaction.Transactional;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter
public class OffreService {

    @Autowired
    private OffreRepository offreRepository;
    @Autowired
    private CategoryRepository categoryRepository;
    @Autowired
    private CompetenceRepository competenceRepository;
    @Autowired
    private UserService userService;
    @Autowired
    private ApplicationService applicationService;

    public List<OfferWithApplicationsDto> findAll() {
        List<Offre> offreList = offreRepository.findAll();
        List<OfferWithApplicationsDto> offerWithApplicationsDtoList = offreList.stream().map(
                offre -> {
                    OfferWithApplicationsDto dto = new OfferWithApplicationsDto();
                    List<ApplicationDto> applications = applicationService.findByOffer(offre.getId());
                    dto.setAvailable(offre.isAvailable());
                    dto.setCategory(offre.getCategory());
                    dto.setCompetences(offre.getCompetences().stream().map(CompetenceDto::fromEntity).toList());
                    dto.setDescription(offre.getDescription());
                    dto.setRecruteur(UserDto.fromEntity(offre.getRecruteur()));
                    dto.setTitle(offre.getTitle());
                    dto.setId(offre.getId());
                    dto.setCreatedAt(offre.getCreatedAt());
                    dto.setApplications(applications);
                    return dto;
                }
        ).toList();
        return offerWithApplicationsDtoList;
    }

    public OffreDto findDtoById(Long id) {
        Offre offre = offreRepository.findById(id).orElseThrow(()->new EntityNotFoundException("Offre with this id not found"));
        return OffreDto.fromEntity(offre);
    }

    public OfferWithApplicationsDto findOfferWithAppsById(Long id) {
        Offre offre = offreRepository.findById(id).orElseThrow(()->new EntityNotFoundException("Offre with this id not found"));
        List<ApplicationDto> applications = applicationService.findByOffer(offre.getId());
        OfferWithApplicationsDto dto = new OfferWithApplicationsDto();
        dto.setAvailable(offre.isAvailable());
        dto.setCategory(offre.getCategory());
        dto.setCompetences(offre.getCompetences().stream().map(CompetenceDto::fromEntity).toList());
        dto.setRecruteur(UserDto.fromEntity(offre.getRecruteur()));
        dto.setDescription(offre.getDescription());
        dto.setRecruteur(UserDto.fromEntity(offre.getRecruteur()));
        dto.setTitle(offre.getTitle());
        dto.setId(offre.getId());
        dto.setCreatedAt(offre.getCreatedAt());
        dto.setApplications(applications);
        return dto;
    }

    public Offre findById(Long id) {
        Offre offre = offreRepository.findById(id).orElseThrow(()->new EntityNotFoundException("Offre with this id not found"));
        return offre;
    }

    public List<OffreDto> findByUser(Long userId){
        List<Application> userApplications = applicationService.findEntityByUser(userId);
        List<Offre> applicationsOffes = userApplications.stream().map(Application::getOffre).toList();
        return applicationsOffes.stream().map(com.interviewApp.interviewApp.dtos.OffreDto::fromEntity).toList();
    }

    public OffreDto enableOffer(Long id) {
        Offre offre = offreRepository.findById(id).orElseThrow(()->new EntityNotFoundException("Offre with this id not found"));
        offre.setAvailable(!offre.isAvailable());
        Offre saved = offreRepository.save(offre);
        return OffreDto.fromEntity(saved);
    }

    public List<OfferWithApplicationsDto> findByRecruteur(Long id) {
        List<Offre> offreList = offreRepository.findByRecruteur(id);
        List<OfferWithApplicationsDto> offerWithApplicationsDtoList = offreList.stream().map(
                offre -> {
                    OfferWithApplicationsDto dto = new OfferWithApplicationsDto();
                    List<ApplicationDto> applications = applicationService.findByOffer(offre.getId());
                    dto.setAvailable(offre.isAvailable());
                    dto.setCategory(offre.getCategory());
                    dto.setCompetences(offre.getCompetences().stream().map(CompetenceDto::fromEntity).toList());
                    dto.setDescription(offre.getDescription());
                    dto.setRecruteur(UserDto.fromEntity(offre.getRecruteur()));
                    dto.setTitle(offre.getTitle());
                    dto.setId(offre.getId());
                    dto.setCreatedAt(offre.getCreatedAt());
                    dto.setApplications(applications);
                    return dto;
                }
        ).toList();
        return offerWithApplicationsDtoList;
    }

    public OffreDto create(AddOffreRequest request) {
        Offre offre = new Offre();
        offre.setDescription(request.getDescription());
        Category category = categoryRepository.findById(request.getCategoryId()).get();
        offre.setCategory(category);
        offre.setTitle(request.getTitle());
        User recruteur = userService.findUserDtoById(request.getRecruteurId());
        offre.setRecruteur(recruteur);
        offre.setAvailable(true);
        List<Competence> savedCompetences = new ArrayList<>();
        if(!request.getCompetences().isEmpty()){
            for(String competence : request.getCompetences()){
                Competence c = competenceRepository.findByTile(competence);
                if(c == null){
                    Competence newCompetence = new Competence();
                    newCompetence.setTitle(competence);
                    Competence saved = competenceRepository.save(newCompetence);
                    savedCompetences.add(saved);
                }else{
                    savedCompetences.add(c);
                }
            }
        }
        offre.setCompetences(savedCompetences);
        Offre savedOffre = offreRepository.save(offre);
        return OffreDto.fromEntity(savedOffre) ;
    }

    public OffreDto update(Long id, AddOffreRequest request) {
        Offre offre = offreRepository.findById(id).get();
        offre.setTitle(request.getTitle());
        offre.setDescription(request.getDescription());
        List<Competence> savedCompetences = new ArrayList<>();
        if(!request.getCompetences().isEmpty()){
            for(String competence : request.getCompetences()){
                Competence c = competenceRepository.findByTile(competence);
                if(c == null){
                    Competence newCompetence = new Competence();
                    newCompetence.setTitle(competence);
                    Competence saved = competenceRepository.save(newCompetence);
                    savedCompetences.add(saved);
                }else{
                    savedCompetences.add(c);
                }
            }
        }
        offre.setCompetences(savedCompetences);
        return OffreDto.fromEntity(offreRepository.save(offre));
    }

    @Transactional
    public OffreDto delete(Long id) {
        Offre offre = offreRepository.findById(id).get();
        offreRepository.deleteById(id);
        return OffreDto.fromEntity(offre);
    }

}
