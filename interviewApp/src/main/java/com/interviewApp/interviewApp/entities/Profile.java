package com.interviewApp.interviewApp.entities;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Entity
@Data
@AllArgsConstructor
@NoArgsConstructor
public class Profile {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private LocalDateTime createdAt;

    private String phone;
    private String image;
    private String address;
    private String presentation;

    @PrePersist
    public void prePersist() {
        createdAt = LocalDateTime.now();
    }
}
