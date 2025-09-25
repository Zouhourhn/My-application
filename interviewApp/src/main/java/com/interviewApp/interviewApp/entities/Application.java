package com.interviewApp.interviewApp.entities;

import com.interviewApp.interviewApp.entities.Offre;
import com.interviewApp.interviewApp.entities.User;
import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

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

    @OneToOne(mappedBy = "application", cascade = CascadeType.ALL)
    private Entretien entretien;

    @OneToOne(cascade = CascadeType.ALL)
    @JoinColumn(name = "curriculum_id", referencedColumnName = "id")
    private Curriculum curriculum;

    @PrePersist
    public void prePersist() {
        createdAt = LocalDateTime.now();
    }
}