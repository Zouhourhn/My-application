package com.interviewApp.interviewApp.controller;

import com.interviewApp.interviewApp.dtos.AddUserRequest;
import com.interviewApp.interviewApp.dtos.ApiResponse;
import com.interviewApp.interviewApp.dtos.UpdatePasswordRequest;
import com.interviewApp.interviewApp.dtos.UpdateProfileRequest;
import com.interviewApp.interviewApp.services.UserService;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@Setter
@Getter
@AllArgsConstructor
@NoArgsConstructor
@RequestMapping("/api/v1/users")
public class UserController {

    @Autowired
    private UserService userService;

    @GetMapping
    public ApiResponse  findAll(
            @RequestParam String roles
    ) {
        return ApiResponse.builder()
                .status(HttpStatus.OK)
                .message("Users fetched successfully")
                .code(HttpStatus.OK.value())
                .data(userService.findAllUsers(roles))
                .build();
    }

    @PostMapping
    public ApiResponse addUser(
            @RequestPart("user") String userJson,
            @RequestPart("image") MultipartFile image
    ){
        return ApiResponse.builder()
                .status(HttpStatus.OK)
                .message("Account created successfully")
                .code(HttpStatus.OK.value())
                .data(userService.create(userJson, image))
                .build();
    }
    @GetMapping("/disabled")
    public ApiResponse  findAllDisabled(
            @RequestParam String roles
    ) {
        return ApiResponse.builder()
                .status(HttpStatus.OK)
                .message("Users fetched successfully")
                .code(HttpStatus.OK.value())
                .data(userService.findAllDisabledUsers(roles))
                .build();
    }

    @GetMapping("/{id}")
    public ApiResponse findById(@PathVariable Long id) {
        return ApiResponse.builder()
                .status(HttpStatus.OK)
                .message("User fetched successfully")
                .code(HttpStatus.OK.value())
                .data(userService.findById(id))
                .build();
    }

    @GetMapping("/{id}/enable")
    public ApiResponse enabeUser(@PathVariable Long id) {
        return ApiResponse.builder()
                .code(HttpStatus.OK.value())
                .message("user enabled/disabled successfully")
                .code(HttpStatus.OK.value())
                .data(userService.enableUser(id))
                .build();
    }

    @PutMapping("/{id}")
    public ApiResponse updateProfile(@PathVariable Long id, @RequestBody UpdateProfileRequest request) {
        return ApiResponse.builder()
                .code(HttpStatus.OK.value())
                .message("Profile updated successfully")
                .code(HttpStatus.NO_CONTENT.value())
                .data(userService.updateUserProfile(id, request))
                .build();
    }

    @PatchMapping("/{id}/password")
    public ApiResponse updatePassword(@PathVariable Long id, @RequestBody UpdatePasswordRequest request) {
        return ApiResponse.builder()
                .code(HttpStatus.OK.value())
                .message("Password updated successfully")
                .code(HttpStatus.NO_CONTENT.value())
                .data(userService.updatePassword(id, request))
                .build();
    }
}
