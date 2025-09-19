package com.interviewApp.interviewApp.repository;

import com.interviewApp.interviewApp.entities.Entretien;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.Collection;
import java.util.List;

@Repository
public interface EntretienRepository extends JpaRepository<Entretien, Long> {
    @Query("select e from Entretien e where e.application.offre.recruteur.id = :recruteurId")
    List<Entretien> findByRecruteur(Long recruteurId);

    @Query("select e from Entretien e where e.application.user.id = :recruteurId")
    List<Entretien> findByUser(Long userId);
}
