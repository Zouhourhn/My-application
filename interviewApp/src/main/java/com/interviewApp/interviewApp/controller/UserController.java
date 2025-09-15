package com.interviewApp.interviewApp.controller;

import com.interviewApp.interviewApp.entities.User;
import com.interviewApp.interviewApp.repository.UserRepository;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@Setter
@Getter
@AllArgsConstructor
@NoArgsConstructor
@RequestMapping("/api/v1/users")
public class UserController {

    @Autowired
    private UserRepository userRepository;

    @GetMapping
    public List<User> findAll() {
        System.out.println("users invloked");
        return userRepository.findAll();
    }
}
