package com.project.Controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.web.bind.annotation.*;

import com.project.Dto.CurriculumDTO;
import com.project.Service.CurriculumService;


import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("curriculum")
@RequiredArgsConstructor
public class CurriculumController {
    @Autowired
    private CurriculumService curriculumService;


	@GetMapping
    public Page<CurriculumDTO> getCurriculums(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size
    )
    {
        Pageable pageable = PageRequest.of(page, size);
    	return curriculumService.getAllCurriculum(pageable);
    }


    @PostMapping
    public CurriculumDTO addOneCurriculum(@RequestBody CurriculumDTO curriculum)
    {
	return curriculumService.addOneCurriculum(curriculum);	
    }

   

    @DeleteMapping("/{id}")
    public void deleteOneCurriculum(@PathVariable long id)
    {
    	curriculumService.deleteOneCurriculum(id);	
    }
}
