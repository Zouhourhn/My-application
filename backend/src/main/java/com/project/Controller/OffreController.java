package com.project.Controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.web.bind.annotation.*;

import com.project.Dto.OffreDTO;
import com.project.Service.OffreService;

import lombok.RequiredArgsConstructor;


@RestController
@RequestMapping("offre")
@RequiredArgsConstructor
public class OffreController {
    @Autowired
    private OffreService offreService;


	 @GetMapping
	    public Page<OffreDTO> getOffre(
             @RequestParam(defaultValue = "0") int page,
             @RequestParam(defaultValue = "10") int size
     )
     {
         Pageable pageable = PageRequest.of(page, size);
	    	return offreService.getAllOffre(pageable);
	    	
	    }


	    @PostMapping
	    public OffreDTO addOneOffre(@RequestBody OffreDTO offre)
	    {
	    	return offreService.addOneOffre(offre);
	    }

	   

	    @DeleteMapping("/{id}")
	    public void deleteOneOffre(@PathVariable long id)
	    {
	    	offreService.deleteOneOffre(id);	
	    }
}
