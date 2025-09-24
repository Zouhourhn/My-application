package com.interviewApp.interviewApp.controller;

import com.interviewApp.interviewApp.dtos.AddUserRequest;
import com.interviewApp.interviewApp.dtos.ApiResponse;
import com.interviewApp.interviewApp.dtos.UpdateProfileRequest;
import com.interviewApp.interviewApp.entities.Profile;
import com.interviewApp.interviewApp.services.ProfileService;
import lombok.AllArgsConstructor;
import lombok.NoArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@NoArgsConstructor
@AllArgsConstructor
@RestController
@RequestMapping("/api/v1/profile")
public class ProfileController {

    @Autowired
    private ProfileService profileService;

    @GetMapping("/{id}")
    public ApiResponse findById(@PathVariable Long id){
        return ApiResponse.builder()
                .code(HttpStatus.OK.value())
                .status(HttpStatus.OK)
                .message("Successfully retrieved profile")
                .data(profileService.findById(id))
                .build();
    }

    @PatchMapping("/{profileId}/image")
    public ApiResponse updateImage(
            @RequestPart("image") MultipartFile image,
            @PathVariable Long profileId
    ){
        return ApiResponse.builder()
                .status(HttpStatus.OK)
                .message("Image updated successfully")
                .code(HttpStatus.OK.value())
                .data(profileService.updateImage(profileId, image))
                .build();
    }

    @PutMapping("/{id}")
    public ApiResponse update(@PathVariable Long id, @RequestBody UpdateProfileRequest updated){
        return ApiResponse.builder()
                .code(HttpStatus.OK.value())
                .status(HttpStatus.OK)
                .message("Successfully updated profile")
                .data(profileService.update(id, updated))
                .build();
    }


}
