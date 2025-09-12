package com.project.Controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.web.bind.annotation.*;

import com.project.Dto.CategorieDTO;
import com.project.Service.CategorieService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("categorie")
@RequiredArgsConstructor
public class CategorieController {
    @Autowired
    private CategorieService categorieService;


	@GetMapping
    public Page<CategorieDTO> getCategorie(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size
    )
    {
		Pageable pageable = PageRequest.of(page, size);
        return categorieService.getAllCategorie(pageable);
    }


    @PostMapping
    public CategorieDTO addOneCategorie(@RequestBody CategorieDTO categorie)
    {
	return categorieService.addOneCategorie(categorie);	
    }

   

    @DeleteMapping("/{id}")
    public void deleteOneCategorie(@PathVariable long id)
    {
    	categorieService.deleteOneCategorie(id);	
    }
}
