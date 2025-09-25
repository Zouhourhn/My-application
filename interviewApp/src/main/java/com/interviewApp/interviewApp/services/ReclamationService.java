package com.interviewApp.interviewApp.services;

import com.interviewApp.interviewApp.dtos.AddReclamationRequest;
import com.interviewApp.interviewApp.dtos.ReclamationDto;
import com.interviewApp.interviewApp.entities.Reclamation;
import com.interviewApp.interviewApp.exception.InvalidEntityException;
import com.interviewApp.interviewApp.repository.ReclamationRepository;
import lombok.AllArgsConstructor;
import lombok.NoArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@AllArgsConstructor
@NoArgsConstructor
public class ReclamationService {
    @Autowired
    private ReclamationRepository  reclamationRepository;
    @Autowired
    private UserService userService;

    public List<ReclamationDto> findByUser(Long userId){
        return reclamationRepository.findByUser(userId).stream().map(ReclamationDto::fromEntity).toList();
    }

    public List<ReclamationDto> findAll(){
        return reclamationRepository.findAll().stream().map(ReclamationDto::fromEntity).toList();
    }

    public ReclamationDto create(AddReclamationRequest request){
        Reclamation reclamation = new Reclamation();
        reclamation.setContent(request.getContent());
        reclamation.setType(request.getType());
        reclamation.setStatus("Pending");
        reclamation.setTitle(request.getTitle());
        reclamation.setUser(userService.findUserDtoById(request.getUserId()));
        return ReclamationDto.fromEntity(reclamationRepository.save(reclamation));
    }

    public ReclamationDto delete(Long id){
        Reclamation reclamation = reclamationRepository.findById(id).orElseThrow(()->new InvalidEntityException("Reclamation not found"));
        reclamationRepository.delete(reclamation);
        return ReclamationDto.fromEntity(reclamation);
    }

    public ReclamationDto findById(Long id){
        Reclamation reclamation = reclamationRepository.findById(id).orElseThrow(()->new InvalidEntityException("Reclamation not found"));
        return ReclamationDto.fromEntity(reclamation);
    }
    public ReclamationDto update(Long id, AddReclamationRequest request){
        Reclamation reclamation = reclamationRepository.findById(id).orElseThrow(()->new InvalidEntityException("Reclamation not found"));
        reclamation.setContent(request.getContent());
        reclamation.setTitle(request.getTitle());
        reclamation.setType(request.getType());
        return ReclamationDto.fromEntity(reclamationRepository.save(reclamation));
    }


    public ReclamationDto resolve(Long id, String status){
        Reclamation reclamation = reclamationRepository.findById(id).orElseThrow(()->new InvalidEntityException("Reclamation not found"));
        reclamation.setStatus(status);
        return ReclamationDto.fromEntity(reclamationRepository.save(reclamation));
    }
}
