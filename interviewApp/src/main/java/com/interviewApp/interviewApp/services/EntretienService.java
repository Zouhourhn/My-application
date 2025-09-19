package com.interviewApp.interviewApp.services;

import com.interviewApp.interviewApp.dtos.AddEntretienRequest;
import com.interviewApp.interviewApp.dtos.EntretienDto;
import com.interviewApp.interviewApp.entities.Entretien;
import com.interviewApp.interviewApp.exception.EntityNotFoundException;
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
        Entretien savedEntretien = entretienRepository.save(entretien);
        return EntretienDto.fromEntity(savedEntretien);
    }
    public EntretienDto create(AddEntretienRequest request){
        Entretien  entretien = new Entretien();
        entretien.setLieu(request.getLieu());
        entretien.setType(request.getType());
        entretien.setDate(request.getDate());
        Entretien savedEntretien = entretienRepository.save(entretien);
        return EntretienDto.fromEntity(savedEntretien);
    }
}
