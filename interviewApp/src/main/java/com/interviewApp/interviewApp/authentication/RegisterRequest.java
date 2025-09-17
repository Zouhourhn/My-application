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
    private String roles;
    private String password;
    private String presentation;
    private String address;
    private String phone;
    private String image;
    private String company;
    private String grade;

}
