package com.interviewApp.interviewApp.entities;

import com.interviewApp.interviewApp.entities.Offre;
import com.interviewApp.interviewApp.entities.User;
import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter
@Builder
public class Application {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String comment;

    private LocalDateTime createdAt;
    private String status;

    @ManyToOne
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @ManyToOne
    @JoinColumn(name = "offre_id", nullable = false)
    private Offre offre;

    @OneToMany(mappedBy = "application", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<Entretien> entretiens = new ArrayList<>();

    @ManyToOne
    @JoinColumn(name = "curriculum_id") // many applications can share the same CV
    private Curriculum curriculum;

    @PrePersist
    public void prePersist() {
        createdAt = LocalDateTime.now();
    }
}