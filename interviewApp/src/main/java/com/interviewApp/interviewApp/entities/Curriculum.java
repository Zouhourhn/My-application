package com.interviewApp.interviewApp.entities;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Curriculum {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String title;
    private boolean visibility;
    private LocalDateTime createdAt;
    private String file;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = true)
    User user;

    @ManyToMany(fetch = FetchType.EAGER)
    @JoinTable(
            name = "curriculum_competence",
            joinColumns = @JoinColumn(name = "curriculum_id"),
            inverseJoinColumns = @JoinColumn(name = "competence_id")
    )
    private List<Competence> competences = new ArrayList<>();

    @OneToOne(mappedBy = "curriculum")
    private Application application;

    @PrePersist
    public void prePersist() {
        createdAt = LocalDateTime.now();
    }

}
