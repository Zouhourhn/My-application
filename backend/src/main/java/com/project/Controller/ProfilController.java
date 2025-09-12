package com.project.Controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.web.bind.annotation.*;

import com.project.Dto.ProfilDTO;

import com.project.Service.ProfilService;

import lombok.RequiredArgsConstructor;


@RestController
@RequestMapping("profil")
@RequiredArgsConstructor
public class ProfilController {
	 @Autowired
	    private ProfilService profilService;
	
	 @GetMapping
	    public Page<ProfilDTO> getProfil(
             @RequestParam(defaultValue = "0") int page,
             @RequestParam(defaultValue = "10") int size
     )
     {
         Pageable pageable = PageRequest.of(page, size);
	    	return profilService.getAllProfil(pageable);
	    	
	    }


	    @PostMapping
	    public ProfilDTO addOneProfil(@RequestBody ProfilDTO profil)
	    {
		return profilService.addOneProfil(profil);	
	    }

	   

	    @DeleteMapping("/{id}")
	    public void deleteOneProfil(@PathVariable long id)
	    {
	    	profilService.deleteOneProfil(id);	
	    }
}
