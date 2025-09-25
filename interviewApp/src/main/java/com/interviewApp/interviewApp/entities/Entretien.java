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

    @OneToOne
    @JoinColumn(name = "application_id", referencedColumnName = "id", unique = true, nullable = false)
    private Application application;


    @PrePersist
    public void prePersist() {
        createdAt = LocalDateTime.now();
    }
}
