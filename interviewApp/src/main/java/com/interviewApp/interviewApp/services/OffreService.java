package com.interviewApp.interviewApp.services;

import com.interviewApp.interviewApp.dtos.AddOffreRequest;
import com.interviewApp.interviewApp.dtos.OffreDto;
import com.interviewApp.interviewApp.entities.Category;
import com.interviewApp.interviewApp.entities.Offre;
import com.interviewApp.interviewApp.entities.User;
import com.interviewApp.interviewApp.repository.CategoryRepository;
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
public class OffreService {

    @Autowired
    private OffreRepository offreRepository;
    @Autowired
    private CategoryRepository categoryRepository;
    @Autowired
    private UserService userService;

    public List<OffreDto> findAll() {
        return offreRepository.findAll().stream().map(OffreDto::fromEntity).toList();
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
        return OffreDto.fromEntity(offreRepository.save(offre)) ;
    }

    public OffreDto update(Long id, AddOffreRequest request) {
        Offre offre = offreRepository.findById(id).get();
        offre.setTitle(request.getTitle());
        offre.setDescription(request.getDescription());
        return OffreDto.fromEntity(offreRepository.save(offre));
    }

    public OffreDto delete(Long id) {
        Offre offre = offreRepository.findById(id).get();
        offreRepository.deleteById(id);
        return OffreDto.fromEntity(offre);
    }

}
