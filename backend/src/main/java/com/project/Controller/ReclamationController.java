package com.project.Controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.web.bind.annotation.*;

import com.project.Dto.ReclamationDTO;
import com.project.Service.ReclamationService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("reclamation")
@RequiredArgsConstructor
public class ReclamationController {
	 @Autowired
     private ReclamationService reclamationService;
	

	  @GetMapping
	    public Page<ReclamationDTO> getReclamation(
              @RequestParam(defaultValue = "0") int page,
              @RequestParam(defaultValue = "10") int size
      )
      {
          Pageable pageable = PageRequest.of(page, size);
	    	return reclamationService.getAllReclamation(pageable);
	    	
	    }


	    @PostMapping
	    public ReclamationDTO addOneReclamation(@RequestBody ReclamationDTO reclamation)
	    {
		return reclamationService.addOneReclamation(reclamation);	
	    }

	   

	    @DeleteMapping("/{id}")
	    public void deleteOneReclamation(@PathVariable long id)
	    {
	    	reclamationService.deleteOneReclamation(id);	
	    }
}
