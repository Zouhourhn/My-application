package com.interviewApp.interviewApp.controller;

import com.interviewApp.interviewApp.dtos.AddCompetenceRequest;
import com.interviewApp.interviewApp.dtos.ApiResponse;
import com.interviewApp.interviewApp.services.CompetenceService;
import com.interviewApp.interviewApp.services.CurriculumService;
import lombok.AllArgsConstructor;
import lombok.NoArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/competences")
@AllArgsConstructor
@NoArgsConstructor
public class CompetenceController {

    @Autowired
    private CompetenceService competenceService;

    @PostMapping("")
    public ApiResponse create(
            @RequestBody AddCompetenceRequest request
    ){
        return ApiResponse.builder()
                .status(HttpStatus.OK)
                .code(HttpStatus.OK.value())
                .message("Competence created successfully")
                .data(competenceService.create(request))
                .build();
    }

    @GetMapping("/{id}")
    public ApiResponse getById(@PathVariable Long id){
        return ApiResponse.builder()
                .status(HttpStatus.OK)
                .code(HttpStatus.OK.value())
                .message("Success")
                .data(competenceService.getCompetenceDtoById(id))
                .build();
    }

    @GetMapping("/cv/{cvId}")
    public ApiResponse getByUser(@PathVariable Long cvId){
        return ApiResponse.builder()
                .status(HttpStatus.OK)
                .code(HttpStatus.OK.value())
                .message("Success")
                .data(competenceService.getByCv(cvId))
                .build();
    }

    @PutMapping("/{id}")
    public ApiResponse update(
            @PathVariable Long id,
            @RequestBody String request
    ){
        return ApiResponse.builder()
                .status(HttpStatus.OK)
                .code(HttpStatus.OK.value())
                .message("Competence updated successfully")
                .data(competenceService.update(id, request))
                .build();
    }
//
    @DeleteMapping("/{id}")
    public ApiResponse delete(
            @PathVariable Long id
    ){
        return ApiResponse.builder()
                .status(HttpStatus.OK)
                .code(HttpStatus.OK.value())
                .message("Competence deleted successfully")
                .data(competenceService.delete(id))
                .build();
    }

}
