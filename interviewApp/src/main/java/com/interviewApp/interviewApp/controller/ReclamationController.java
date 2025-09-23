package com.interviewApp.interviewApp.controller;

import com.interviewApp.interviewApp.dtos.AddReclamationRequest;
import com.interviewApp.interviewApp.dtos.ApiResponse;
import com.interviewApp.interviewApp.repository.ReclamationRepository;
import com.interviewApp.interviewApp.services.ReclamationService;
import lombok.AllArgsConstructor;
import lombok.NoArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@AllArgsConstructor
@NoArgsConstructor
@RestController
@RequestMapping("/api/v1/reclamations")
public class ReclamationController {

    @Autowired
    private ReclamationService reclamationService;

    @GetMapping
    public ApiResponse findAll(){
        return ApiResponse.builder()
                .status(HttpStatus.OK)
                .message("Reclamations fetched successfully")
                .code(HttpStatus.OK.value())
                .data(reclamationService.findAll())
                .build();
    }

    @GetMapping("/{id}")
    public ApiResponse findById(@PathVariable Long id){
        return ApiResponse.builder()
                .status(HttpStatus.OK)
                .message("Reclamation fetched successfully")
                .code(HttpStatus.OK.value())
                .data(reclamationService.findById(id))
                .build();
    }

    @GetMapping("/user/{userId}")
    public ApiResponse findByUser(@PathVariable Long userId){
        return ApiResponse.builder()
                .status(HttpStatus.OK)
                .message("Reclamations fetched successfully")
                .code(HttpStatus.OK.value())
                .data(reclamationService.findByUser(userId))
                .build();
    }

    @DeleteMapping("/{id}")
    public ApiResponse delete(@PathVariable Long id){
        return ApiResponse.builder()
                .status(HttpStatus.OK)
                .message("Reclamation deleted successfully")
                .code(HttpStatus.OK.value())
                .data(reclamationService.delete(id))
                .build();
    }
    @PutMapping("/{id}")
    public ApiResponse update(@PathVariable Long id, @RequestBody AddReclamationRequest request){
        return ApiResponse.builder()
                .status(HttpStatus.OK)
                .message("Reclamations updated successfully")
                .code(HttpStatus.OK.value())
                .data(reclamationService.update(id, request))
                .build();
    }

    @PostMapping
    public ApiResponse create(@RequestBody AddReclamationRequest request){
        return ApiResponse.builder()
                .status(HttpStatus.OK)
                .message("Reclamation sent successfully")
                .code(HttpStatus.OK.value())
                .data(reclamationService.create(request))
                .build();
    }

    @PatchMapping("/{id}/resolve")
    public ApiResponse update(@PathVariable Long id, @RequestBody String status){
        return ApiResponse.builder()
                .status(HttpStatus.OK)
                .message("Reclamation status updated successfully")
                .code(HttpStatus.OK.value())
                .data(reclamationService.resolve(id, status))
                .build();
    }
}
