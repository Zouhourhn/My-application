package com.interviewApp.interviewApp.controller;

import com.interviewApp.interviewApp.dtos.AddOffreRequest;
import com.interviewApp.interviewApp.dtos.ApiResponse;
import com.interviewApp.interviewApp.services.OffreService;
import com.interviewApp.interviewApp.services.UserService;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@RequestMapping("/api/v1/offres")
public class OffreController {

    @Autowired
    private OffreService offreServicee;
    @Autowired
    private UserService userService;

    @GetMapping("")
    public ApiResponse findAll(){
        return ApiResponse.builder()
                .data(offreServicee.findAll())
                .code(HttpStatus.OK.value())
                .status(HttpStatus.OK)
                .build();
    }

    @GetMapping("/{offerId}/user/{userId}/apply")
    public ApiResponse apply(
            @PathVariable Long userId,
            @PathVariable Long offerId
    ){
        return ApiResponse.builder()
                .data(offreServicee.apply(offerId, userId))
                .code(HttpStatus.OK.value())
                .message("Application sent successfully")
                .status(HttpStatus.OK)
                .build();
    }

    @DeleteMapping("/{offerId}/user/{userId}/apply")
    public ApiResponse cancelSubscription(
            @PathVariable Long userId,
            @PathVariable Long offerId
    ){
        return ApiResponse.builder()
                .data(offreServicee.cancelSubscription(offerId, userId))
                .code(HttpStatus.OK.value())
                .message("Application cancelled successfully")
                .status(HttpStatus.OK)
                .build();
    }

    @PatchMapping("/{id}")
    public ApiResponse enableOffer(@PathVariable Long id){
        return ApiResponse.builder()
                .data(offreServicee.enableOffer(id))
                .code(HttpStatus.OK.value())
                .status(HttpStatus.OK)
                .build();
    }

    @PostMapping("")
    public ApiResponse create(@RequestBody AddOffreRequest request){
        return ApiResponse.builder()
                .code(HttpStatus.CREATED.value())
                .status(HttpStatus.CREATED)
                .data(offreServicee.create(request))
                .message("Offre created successfully")
                .build();
    }

    @GetMapping("/recruteur/{recruteurId}")
    public ApiResponse findByRecruteur(
            @PathVariable Long recruteurId
    ){
        return ApiResponse.builder()
                .data(offreServicee.findByRecruteur(recruteurId))
                .code(HttpStatus.OK.value())
                .status(HttpStatus.OK)
                .message("Offres retrieved successfully")
                .build();
    }

    @DeleteMapping("/{id}")
    public ApiResponse delete(
            @PathVariable Long id
    ){
        return ApiResponse.builder()
                .data(offreServicee.delete(id))
                .code(HttpStatus.OK.value())
                .status(HttpStatus.OK)
                .message("Offre deleted successfully")
                .build();
    }

    @PutMapping("/{id}")
    public ApiResponse update(
            @PathVariable Long id,
            @RequestBody AddOffreRequest request
            ){
        return ApiResponse.builder()
                .data(offreServicee.update(id, request))
                .code(HttpStatus.OK.value())
                .status(HttpStatus.OK)
                .message("Offre updated successfully")
                .build();
    }

    @GetMapping("/{id}")
    public ApiResponse findById(
            @PathVariable Long id
    ){
        return ApiResponse.builder()
                .data(offreServicee.findById(id))
                .code(HttpStatus.OK.value())
                .status(HttpStatus.OK)
                .message("Offre retrieved successfully")
                .build();
    }
}
