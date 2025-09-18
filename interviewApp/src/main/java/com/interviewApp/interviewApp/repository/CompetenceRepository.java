package com.interviewApp.interviewApp.repository;

import com.interviewApp.interviewApp.entities.Competence;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

@Repository
public interface CompetenceRepository extends JpaRepository<Competence, Long> {
    @Query("select c from Competence c where c.title = :competence")
    Competence findByTile(String competence);
}
