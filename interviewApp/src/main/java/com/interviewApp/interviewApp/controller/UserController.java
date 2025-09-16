package com.interviewApp.interviewApp.controller;

import com.interviewApp.interviewApp.dtos.ApiResponse;
import com.interviewApp.interviewApp.dtos.UpdateProfileRequest;
import com.interviewApp.interviewApp.entities.User;
import com.interviewApp.interviewApp.repository.UserRepository;
import com.interviewApp.interviewApp.services.UserService;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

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
    public List<User> findAll() {
        return userService.findAllUsers();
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
}
