package com.interviewApp.interviewApp.authentication;

import lombok.*;

@Builder
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class RegisterRequest {
    private String firstName;
    private String lastName;
    private String email;
    private String role;
    private String password;
    private String presentation;
    private String address;
    private String phone;
    private String image;

}
