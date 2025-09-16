package com.interviewApp.interviewApp;

import com.interviewApp.interviewApp.services.UserService;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
public class InterviewAppApplication {

	public static void main(String[] args) {
		SpringApplication.run(InterviewAppApplication.class, args);
	}

    @Bean
    public CommandLineRunner initAdmin(UserService userService) {
        return args -> {
            userService.initAdminAccount();
        };
    }

}
