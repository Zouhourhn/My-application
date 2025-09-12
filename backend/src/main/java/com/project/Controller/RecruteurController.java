package com.project.Controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;

import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.web.bind.annotation.*;

import com.project.Dto.RecruteurDTO;
import com.project.Service.RecruteurService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("recruteur")
@RequiredArgsConstructor
public class RecruteurController {
	 @Autowired
	    private RecruteurService recruteurService;
	
	
	  @GetMapping
	    public Page<RecruteurDTO> getRecruteur(
              @RequestParam(defaultValue = "0") int page,
              @RequestParam(defaultValue = "10") int size
      )
      {
          Pageable pageable = PageRequest.of(page, size);
		  return recruteurService.getAllRecruteur(pageable);
	    	
	    }


	    @PostMapping
	    public RecruteurDTO addOneRecruteur(@RequestBody RecruteurDTO recruteur)
	    {
		return recruteurService.addOneRecruteur(recruteur);	
	    }

	   

	    @DeleteMapping("/{id}")
	    public void deleteOneRecruteur(@PathVariable long id)
	    {
	    	recruteurService.deleteOneRecruteur(id);	
	    }
}
