package com.project.Service;



import org.springframework.data.domain.Page;

import com.project.Dto.RecruteurDTO;
import org.springframework.data.domain.Pageable;


public interface RecruteurService {

	public Page<RecruteurDTO> getAllRecruteur  (Pageable pageable);
	public RecruteurDTO addOneRecruteur(RecruteurDTO recruteur);
	public void deleteOneRecruteur(long id);
	Page<RecruteurDTO> getAllRecruteurs(org.springframework.data.domain.Pageable pageable);
	

	

}
