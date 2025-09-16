package com.interviewApp.interviewApp.authentication;

import com.interviewApp.interviewApp.dtos.ApiResponse;
import com.interviewApp.interviewApp.entities.Profile;
import com.interviewApp.interviewApp.services.ProfileService;
import lombok.AllArgsConstructor;
import lombok.NoArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@NoArgsConstructor
@AllArgsConstructor
@RestController
@RequestMapping("/api/v1/profile")
public class ProfileController {

    @Autowired
    private ProfileService profileService;

    public ApiResponse findById(@RequestParam Long id){
        return ApiResponse.builder()
                .code(HttpStatus.OK.value())
                .status(HttpStatus.OK)
                .message("Successfully retrieved profile")
                .data(profileService.findById(id))
                .build();
    }
    public ApiResponse update(@RequestParam Long id, @RequestBody Profile updated){
        return ApiResponse.builder()
                .code(HttpStatus.OK.value())
                .status(HttpStatus.OK)
                .message("Successfully updated profile")
                .data(profileService.update(id, updated))
                .build();
    }


}
