package com.interviewApp.interviewApp.controller;

import com.interviewApp.interviewApp.dtos.AddCurriculumRequest;
import com.interviewApp.interviewApp.dtos.ApiResponse;
import com.interviewApp.interviewApp.services.CurriculumService;
import lombok.AllArgsConstructor;
import lombok.NoArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/v1/cvs")
@AllArgsConstructor
@NoArgsConstructor
public class CurriculumController {

    @Autowired
    private CurriculumService curriculumService;

    @PostMapping
    public ApiResponse createCv(
            @RequestPart("cv") String cvJson, @RequestPart("file") MultipartFile file
    ){
        return ApiResponse.builder()
                .status(HttpStatus.OK)
                .code(HttpStatus.OK.value())
                .message("Curriculum created successfully")
                .data(curriculumService.create(cvJson, file))
                .build();
    }

    @GetMapping("/{id}")
    public ApiResponse getCurriculumById(@PathVariable Long id){
        return ApiResponse.builder()
                .status(HttpStatus.OK)
                .code(HttpStatus.OK.value())
                .message("Success")
                .data(curriculumService.getCurriculumDtoById(id))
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
