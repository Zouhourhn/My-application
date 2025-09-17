package com.interviewApp.interviewApp.controller;

import com.interviewApp.interviewApp.entities.Category;
import com.interviewApp.interviewApp.services.CategoryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/categories")
public class CategoryController {

    @Autowired
    private CategoryService categoryService;

    @GetMapping()
    public List<Category> findAll(){
        return categoryService.findAll();
    }

    @GetMapping("/{id}")
    public Category findById(@PathVariable Long id){
        return categoryService.findById(id);
    }

    @DeleteMapping("/{id}")
    public Category delete(@PathVariable Long id){
        return categoryService.delete(id);
    }
    @PutMapping("/{id}")
    public Category update(
            @PathVariable Long id,
            @RequestBody String title){
        return categoryService.update(id, title);
    }
    @PostMapping("")
    public Category create(
            @RequestBody String title){
        return categoryService.create(title);
    }
}
