package com.interviewApp.interviewApp.controller;

import com.interviewApp.interviewApp.dtos.ApiResponse;
import com.interviewApp.interviewApp.dtos.ApplyApplicationRequest;
import com.interviewApp.interviewApp.services.ApplicationService;
import lombok.AllArgsConstructor;
import lombok.NoArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/applications")
@AllArgsConstructor
@NoArgsConstructor
public class ApplicationController {

    @Autowired
    private ApplicationService applicationService;

    @GetMapping("/{id}")
    public ApiResponse findById(@PathVariable Long id) {
        return ApiResponse.builder()
                .status(HttpStatus.OK)
                .message("Application fetched successfully")
                .code(HttpStatus.OK.value())
                .data(applicationService.findDtoById(id))
                .build();
    }

    @DeleteMapping("/{id}/decline")
    public ApiResponse decline(@PathVariable Long id) {
        return ApiResponse.builder()
                .status(HttpStatus.OK)
                .message("Application declined successfully")
                .code(HttpStatus.OK.value())
                .data(applicationService.decline(id))
                .build();
    }

    @GetMapping("/recruteur/{recruteurId}")
    public ApiResponse findByRecruteur(@PathVariable Long recruteurId) {
        return ApiResponse.builder()
                .status(HttpStatus.OK)
                .message("Application fetched successfully")
                .code(HttpStatus.OK.value())
                .data(applicationService.findByRecruteur(recruteurId))
                .build();
    }

    @PostMapping("/apply")
    public ApiResponse create(
            @RequestBody ApplyApplicationRequest request
    ) {
        return ApiResponse.builder()
                .status(HttpStatus.OK)
                .message("Application submitted successfully")
                .code(HttpStatus.OK.value())
                .data(applicationService.create(request))
                .build();
    }

    @DeleteMapping("/user/{userId}/offer/{offerId}")
    public ApiResponse cancelSubscription(@PathVariable Long userId, @PathVariable Long offerId) {
        return ApiResponse.builder()
                .status(HttpStatus.OK)
                .message("Application cancelled successfully")
                .code(HttpStatus.OK.value())
                .data(applicationService.cancelSubscription(userId, offerId))
                .build();
    }

    @GetMapping
    public ApiResponse findAll() {
        return ApiResponse.builder()
                .status(HttpStatus.OK)
                .message("Applications fetched successfully")
                .code(HttpStatus.OK.value())
                .data(applicationService.findAll())
                .build();
    }

    @GetMapping("/user/{userId}")
    public ApiResponse finByUser(@PathVariable Long userId) {
        return ApiResponse.builder()
                .status(HttpStatus.OK)
                .message("Applications fetched successfully")
                .code(HttpStatus.OK.value())
                .data(applicationService.findByUser(userId))
                .build();
    }

    @GetMapping("/offer/{offerId}")
    public ApiResponse findByOffer(@PathVariable Long offerId) {
        return ApiResponse.builder()
                .status(HttpStatus.OK)
                .message("Applications fetched successfully")
                .code(HttpStatus.OK.value())
                .data(applicationService.findByOffer(offerId))
                .build();
    }

    @DeleteMapping("/{id}")
    public ApiResponse delete(@PathVariable Long id) {
        return ApiResponse.builder()
                .status(HttpStatus.OK)
                .message("Applications deleted successfully")
                .code(HttpStatus.OK.value())
                .data(applicationService.deleteById(id))
                .build();
    }
}
