package com.interviewApp.interviewApp.repository;

import com.interviewApp.interviewApp.entities.Competence;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface CompetenceRepository extends JpaRepository<Competence, Long> {
    @Query("SELECT c FROM Competence c WHERE c.curriculum.id = :cvId")
    List<Competence> findByCv(@Param("userId") Long cvId);
}
