package com.interviewApp.interviewApp.controller;

import com.interviewApp.interviewApp.dtos.ApiResponse;
import com.interviewApp.interviewApp.services.CategoryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;


@RestController
@RequestMapping("/api/v1/categories")
public class CategoryController {

    @Autowired
    private CategoryService categoryService;

    @GetMapping()
    public ApiResponse findAll(){
        return ApiResponse.builder()
                .status(HttpStatus.OK)
                .code(HttpStatus.OK.value())
                .message("categories retrieved successfully")
                .data(categoryService.findAll())
                .build();
    }

    @GetMapping("/{id}")
    public ApiResponse findById(@PathVariable Long id){
        return ApiResponse.builder()
                .status(HttpStatus.OK)
                .code(HttpStatus.OK.value())
                .message("category retieved successfully")
                .data(categoryService.findById(id))
                .build();
    }

    @DeleteMapping("/{id}")
    public ApiResponse delete(@PathVariable Long id){
        return ApiResponse.builder()
                .status(HttpStatus.OK)
                .code(HttpStatus.OK.value())
                .message("category deleted successfully")
                .data(categoryService.delete(id))
                .build();
    }
    @PutMapping("/{id}")
    public ApiResponse update(
            @PathVariable Long id,
            @RequestBody String title){
        return ApiResponse.builder()
                .status(HttpStatus.OK)
                .code(HttpStatus.OK.value())
                .message("category updated successfully")
                .data(categoryService.update(id, title))
                .build();
    }
    @PostMapping("")
    public ApiResponse create(
            @RequestBody String title){
        return ApiResponse.builder()
                .status(HttpStatus.OK)
                .code(HttpStatus.OK.value())
                .message("categories created successfully")
                .data(categoryService.create(title))
                .build();
    }
}
