package com.interviewApp.interviewApp.authentication;

import lombok.Builder;
import lombok.Data;

import java.util.List;

@Data
@Builder
public class AuthenticationResponse {
    private String fullName;
    private String phone;
    private Long id;
    private String email;
    private List<String> roles;
    private String token;
}
