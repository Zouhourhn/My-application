package com.interviewApp.interviewApp.services;

import com.interviewApp.interviewApp.entities.Category;
import com.interviewApp.interviewApp.exception.EntityNotFoundException;
import com.interviewApp.interviewApp.repository.CategoryRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CategoryService {
    @Autowired
    private CategoryRepository categoryRepository;


    public List<Category> findAll(){
        return categoryRepository.findAll();
    }
   //helper
    public Category findById(Long id){
        return categoryRepository.findById(id).orElseThrow(()->new EntityNotFoundException("Category with this id not found"));
    }

    public Category findBytitle(String title){
        return categoryRepository.findByTitle(title).orElseThrow(()->new EntityNotFoundException("Category with this title already exists"));
    }
    public Category delete(Long id){
        Category category = findById(id);
        categoryRepository.delete(category);
        return category;
    }
    public Category update(Long id, String title){
        Category category = findById(id);
        category.setTitle(title);
        return categoryRepository.save(category);
    }

    public Category create(String title){
        Category category = findBytitle(title);
        //if no category with that title continue the add
        Category c = new Category();
        category.setTitle(title);
        return categoryRepository.save(category);
    }
}
