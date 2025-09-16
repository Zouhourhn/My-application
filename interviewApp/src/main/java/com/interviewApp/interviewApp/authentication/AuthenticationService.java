package com.interviewApp.interviewApp.authentication;

import com.interviewApp.interviewApp.dtos.UserDto;
import com.interviewApp.interviewApp.entities.User;
import com.interviewApp.interviewApp.repository.UserRepository;
import com.interviewApp.interviewApp.security.JwtService;
import com.interviewApp.interviewApp.services.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.stereotype.Service;

import java.util.List;


@Service
@RequiredArgsConstructor
public class AuthenticationService {
    private final UserService userService;
    private final UserRepository repository;
    private final JwtService jwtService;
    private final AuthenticationManager authenticationManager;
//    private final ConfirmationService confirmationService;

    public String register(RegisterRequest request) {
        userService.save(request);
        return "Account created successfully";
    }

    public AuthenticationResponse authenticate(AuthenticationRequest request) {
        User user = repository.findByEmail(request.getEmail());
        //create an authentication object for this user
        UsernamePasswordAuthenticationToken authentication
                = new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword());
        //authenticate the user
        authenticationManager.authenticate(authentication);
        //generate a jwt token to send back
        var jwtToken = jwtService.generateToken(user);
        String role = user.getRoles().replace("ROLE_", "");
        return AuthenticationResponse.builder()
                .fullName(user.getFirstName() + " " + user.getLastName())
                .roles(List.of(role))
                .id(user.getId())
                .email(user.getEmail())
                .token(jwtToken)
                .profile_id(user.getProfile().getId())
                .build();
    }

//    public String activateUserAccount(String token) {
//        Confirmation confirmation = confirmationService.findByToken(token);
//        if (confirmation == null) {
//            return "Invalid token, please check your email for a valid activation link";
//        }
//        if (!confirmationService.validateConfirmation(confirmation)) {
//            return "Token has been expired, contact support to generate another token";
//        }
//        return userService.activateUser(confirmation.getUserId());
//    }
}