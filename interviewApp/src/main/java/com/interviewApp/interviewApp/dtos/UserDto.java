package com.interviewApp.interviewApp.dtos;

import com.interviewApp.interviewApp.entities.User;
import lombok.Builder;
import lombok.Data;

import java.time.LocalDate;

@Builder
@Data
public class UserDto {
    private Long id;
    private String firstName;
    private String lastName;
    private LocalDate Birthday;
    private String email;
    private String phone;
    private String roles;



    public static UserDto fromEntity(User User) {
        return UserDto.builder()
                .id(User.getId())
                .email(User.getEmail())
                .firstName(User.getFirstName())
                .lastName(User.getLastName())
                .roles(User.getRoles().replace("ROLE_", ""))
                .build();
    }

    public static User toEntity(UserDto userDto) {
        User user = new User();
        user.setId(userDto.getId());
        user.setEmail(userDto.getEmail());
        user.setFirstName(userDto.getFirstName());
        user.setEmail(userDto.getEmail());
        user.setLastName(user.getLastName());
        user.setRoles(user.getRoles());
        return user;
    }
}