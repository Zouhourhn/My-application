package com.interviewApp.interviewApp.controller;

import com.interviewApp.interviewApp.dtos.AddCurriculumRequest;
import com.interviewApp.interviewApp.dtos.ApiResponse;
import com.interviewApp.interviewApp.services.CurriculumService;
import lombok.AllArgsConstructor;
import lombok.NoArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/curriculum")
@AllArgsConstructor
@NoArgsConstructor
public class CurriculumController {

    @Autowired
    private CurriculumService curriculumService;

    @GetMapping("/{id}")
    public ApiResponse getCurriculumById(@PathVariable Long id){
        return ApiResponse.builder()
                .status(HttpStatus.OK)
                .code(HttpStatus.OK.value())
                .message("Success")
                .data(curriculumService.getCurriculumById(id))
                .build();
    }

    @GetMapping("/user/{userId}")
    public ApiResponse getByUser(@PathVariable Long userId){
        return ApiResponse.builder()
                .status(HttpStatus.OK)
                .code(HttpStatus.OK.value())
                .message("Success")
                .data(curriculumService.findByUser(userId))
                .build();
    }
    @PostMapping("/")
    public ApiResponse create(
            @RequestBody AddCurriculumRequest request
    ){
        return ApiResponse.builder()
                .status(HttpStatus.OK)
                .code(HttpStatus.OK.value())
                .message("Curriculum created successfully")
                .data(curriculumService.create(request))
                .build();
    }

    @PutMapping("/{id}")
    public ApiResponse update(
            @PathVariable Long id,
            @RequestBody AddCurriculumRequest request
    ){
        return ApiResponse.builder()
                .status(HttpStatus.OK)
                .code(HttpStatus.OK.value())
                .message("Curriculum updated successfully")
                .data(curriculumService.update(id, request))
                .build();
    }

    @DeleteMapping("/{id}")
    public ApiResponse delete(
            @PathVariable Long id
    ){
        return ApiResponse.builder()
                .status(HttpStatus.OK)
                .code(HttpStatus.OK.value())
                .message("Curriculum deleted successfully")
                .data(curriculumService.delete(id))
                .build();
    }

}
