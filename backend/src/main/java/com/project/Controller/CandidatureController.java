package com.project.Controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.web.bind.annotation.*;

import com.project.Dto.CandidatureDTO;

import com.project.Service.CandidatureService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("candidature")
@RequiredArgsConstructor
public class CandidatureController {
    @Autowired
    private CandidatureService candidatureService;

	@GetMapping
    public Page<CandidatureDTO> getCandidature(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size
    )
    {
        Pageable pageable = PageRequest.of(page, size);
		return candidatureService.getAllCandidature(pageable);
    }


    @PostMapping
    public CandidatureDTO addOneCandidature(@RequestBody CandidatureDTO candidature)
    {
	return candidatureService.addOneCandidature(candidature);	
    }

   

    @DeleteMapping("/{id}")
    public void deleteOneCandidature(@PathVariable long id)
    {
    	candidatureService.deleteOneCandidature(id);	
    }
}
