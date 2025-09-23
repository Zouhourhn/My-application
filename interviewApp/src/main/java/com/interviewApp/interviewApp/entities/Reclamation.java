package com.interviewApp.interviewApp.entities;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Getter
@Setter
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class Reclamation {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String content;
    private String title;
    @ManyToOne(fetch = FetchType.LAZY)   // Many reclamations → one user
    @JoinColumn(name = "user_id")
    private User user;
    private LocalDateTime createdAt;
    private String type;
    private String status;

    @PrePersist
    public void prePersist() {
        createdAt = LocalDateTime.now();
    }
}
