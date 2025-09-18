package com.interviewApp.interviewApp.services;

import com.interviewApp.interviewApp.dtos.AddOffreRequest;
import com.interviewApp.interviewApp.dtos.OffreDto;
import com.interviewApp.interviewApp.entities.Category;
import com.interviewApp.interviewApp.entities.Competence;
import com.interviewApp.interviewApp.entities.Offre;
import com.interviewApp.interviewApp.entities.User;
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

    public List<OffreDto> findAll() {
        return offreRepository.findAll().stream().map(OffreDto::fromEntity).toList();
    }

    public OffreDto findById(Long id) {
        Offre offre = offreRepository.findById(id).orElseThrow(()->new EntityNotFoundException("Offre with this id not found"));
        return OffreDto.fromEntity(offre);
    }

    public OffreDto enableOffer(Long id) {
        Offre offre = offreRepository.findById(id).orElseThrow(()->new EntityNotFoundException("Offre with this id not found"));
        offre.setAvailable(!offre.isAvailable());
        Offre saved = offreRepository.save(offre);
        return OffreDto.fromEntity(saved);
    }

    @Transactional
    public OffreDto apply(Long offreId, Long userId) {
        Offre offre = offreRepository.findById(offreId)
                .orElseThrow(() -> new EntityNotFoundException("Offre not found"));

        User user = userService.findUserDtoById(userId);

        // Add user to candidats list
        List<User> candidats = offre.getCandidats();
        for(User candidat : candidats) {
            if(candidat.getId().equals(userId)){
                throw new InvalidEntityException("You have already been applied to this offer");
            }
        }
        offre.getCandidats().add(user);
        Offre saved = offreRepository.save(offre);

        // Save the relation (updates join table)
        return OffreDto.fromEntity(saved);
    }

    @Transactional
    public OffreDto cancelSubscription(Long offreId, Long userId) {
        Offre offre = offreRepository.findById(offreId)
                .orElseThrow(() -> new EntityNotFoundException("Offre not found"));

        User user = userService.findUserDtoById(userId);

        // Remove user from candidats list
        offre.getCandidats().remove(user);

        Offre saved = offreRepository.save(offre);

        // Return updated DTO
        return OffreDto.fromEntity(saved);
    }

    public List<OffreDto> findByRecruteur(Long id) {
        return offreRepository.findByRecruteur(id).stream().map(OffreDto::fromEntity).toList();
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
