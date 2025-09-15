package com.interviewApp.interviewApp.authentication;

import com.interviewApp.interviewApp.dtos.UserDto;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class AuthenticationResponse {
    private UserDto user;
    private String access_token;
}
