package com.interviewApp.interviewApp.authentication;

import com.interviewApp.interviewApp.dtos.ApiResponse;
import com.interviewApp.interviewApp.services.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;

@RestController
@RequestMapping("/api/v1/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthenticationService authenticationService;
    private final UserService userService;

    @PostMapping("/register")
    public ApiResponse register(@RequestBody RegisterRequest request) {
        System.out.println("auth controller");
        System.out.println(request.getEmail());
        System.out.println(request.getPassword());
        return ApiResponse.builder()
                .timestamp(LocalDateTime.now())
                .message("signup successfully")
                .code(HttpStatus.CREATED.value())
                .status(HttpStatus.CREATED)
                .data(authenticationService.register(request))
                .build();
    }

    @PostMapping("/authenticate")
    public ApiResponse authenticate(@RequestBody AuthenticationRequest request) {
        System.out.println("auth controller login");
        System.out.println(request.getEmail());
        System.out.println(request.getPassword());
        return ApiResponse.builder()
                .timestamp(LocalDateTime.now())
                .message("logged in successfully")
                .code(HttpStatus.OK.value())
                .status(HttpStatus.OK)
                .data(authenticationService.authenticate(request))
                .build();
    }
//
//    @GetMapping("/verify")
//    public String activateAccount(@RequestParam String token) {
//        return authenticationService.activateUserAccount(token);
//    }

//    @GetMapping("/reset-password")
//    public ApiResponse requestResetToken(@RequestParam(name = "email") String email){
//        userService.requestResetToken(email);
//        return ApiResponse.builder()
//                .timestamp(LocalDateTime.now())
//                .message("reset token sent successfully")
//                .code(HttpStatus.OK.value())
//                .status(HttpStatus.OK)
//                .data("We have sent a reset token to your email, please check you inbox")
//                .build();
//    }


//    @PostMapping("/reset-password")
//    public ApiResponse changePassword(@RequestBody ResetPassword reset){
//        userService.resetPassword(reset);
//        return ApiResponse.builder()
//                .timestamp(LocalDateTime.now())
//                .message("reset token sent successfully")
//                .code(HttpStatus.OK.value())
//                .status(HttpStatus.OK)
//                .data("Password changed successfully !")
//                .build();
//    }
}
