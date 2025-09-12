package com.project.Controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.web.bind.annotation.*;

import com.project.Dto.EntretienDTO;
import com.project.Service.EntretienService;

import lombok.RequiredArgsConstructor;
@RestController
@RequestMapping("entretien")
@RequiredArgsConstructor
public class EntretienController {
	 @Autowired
    private EntretienService entretienService;


	 @GetMapping
	    public Page<EntretienDTO> getEntretien(
             @RequestParam(defaultValue = "0") int page,
             @RequestParam(defaultValue = "10") int size
     )
     {
         Pageable pageable = PageRequest.of(page, size);
		 return entretienService.getAllEntretien(pageable);
	    	
	    }


	    @PostMapping
	    public EntretienDTO addOneEntretien(@RequestBody EntretienDTO entretien)
	    {
		return entretienService.addOneEntretien(entretien);	
	    }

	   

	    @DeleteMapping("/{id}")
	    public void deleteOneEntretien(@PathVariable long id)
	    {
	    	entretienService.deleteOneEntretien(id);	
	    }
}
