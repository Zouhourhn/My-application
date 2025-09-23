package com.interviewApp.interviewApp.dtos;

import lombok.*;

@Builder
@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter
public class AddUserRequest {
    private String firstName;
    private String lastName;
    private String email;
    private String password;
    private String roles;
    private String presentation;
    private String grade;
    private String phone;
    private String address;
    private String company;
    private String image;
}
