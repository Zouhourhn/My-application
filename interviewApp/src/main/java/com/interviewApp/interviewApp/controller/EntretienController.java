package com.interviewApp.interviewApp.controller;

import com.interviewApp.interviewApp.dtos.AddEntretienRequest;
import com.interviewApp.interviewApp.dtos.ApiResponse;
import com.interviewApp.interviewApp.services.EntretienService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/entretien")
public class EntretienController {
    @Autowired
    private EntretienService entretienService;

    @GetMapping
    public ApiResponse findAll(){
        return ApiResponse.builder()
                .message("Entretiens retrieved successfully")
                .status(HttpStatus.OK)
                .code(HttpStatus.OK.value())
                .data(entretienService.findAll())
                .build();
    }
    @GetMapping("/{id}")
    public ApiResponse findById(@PathVariable Long id){
        return ApiResponse.builder()
                .message("Entretien retrieved successfully")
                .status(HttpStatus.OK)
                .code(HttpStatus.OK.value())
                .data(entretienService.findById(id))
                .build();
    }

    @DeleteMapping("/{id}")
    public ApiResponse delete(@PathVariable Long id){
        return ApiResponse.builder()
                .message("Entretien deleted successfully")
                .status(HttpStatus.OK)
                .code(HttpStatus.OK.value())
                .data(entretienService.delete(id))
                .build();
    }

    @GetMapping("/application/{applicationId}")
    public ApiResponse findByApplication(@PathVariable Long applicationId){
        return ApiResponse.builder()
                .message("Entretien retrieved successfully")
                .status(HttpStatus.OK)
                .code(HttpStatus.OK.value())
                .data(entretienService.findByApplication(applicationId))
                .build();
    }
    @GetMapping("/user/{userId}")
    public ApiResponse findByUser(@PathVariable Long userId){
        return ApiResponse.builder()
                .message("Entretien retrieved successfully")
                .status(HttpStatus.OK)
                .code(HttpStatus.OK.value())
                .data(entretienService.findByUser(userId))
                .build();
    }

    @GetMapping("/recruteur/{recruteurId}")
    public ApiResponse findByRecruteur(@PathVariable Long recruteurId){
        return ApiResponse.builder()
                .message("Entretien retrieved successfully")
                .status(HttpStatus.OK)
                .code(HttpStatus.OK.value())
                .data(entretienService.findByRecruteur(recruteurId))
                .build();
    }
    @PostMapping
    public ApiResponse create(@RequestBody AddEntretienRequest request){
        return ApiResponse.builder()
                .message("Entretien created successfully")
                .status(HttpStatus.CREATED)
                .code(HttpStatus.CREATED.value())
                .data(entretienService.create(request))
                .build();
    }

    @PutMapping("/{id}")
    public ApiResponse update(@RequestBody AddEntretienRequest request, @PathVariable Long id){
        return ApiResponse.builder()
                .message("Entretien created successfully")
                .status(HttpStatus.CREATED)
                .code(HttpStatus.CREATED.value())
                .data(entretienService.update(id, request))
                .build();
    }
}
