package com.interviewApp.interviewApp.entities;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter
@Entity
@Builder
public class Entretien {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private LocalDateTime date;
    private LocalDateTime createdAt;
    private String lieu;
    private String type;
    private String comment;

    @ManyToOne
    @JoinColumn(name = "application_id", nullable = false)
    private Application application;


    @PrePersist
    public void prePersist() {
        createdAt = LocalDateTime.now();
    }
}
