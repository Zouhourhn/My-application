package com.interviewApp.interviewApp.repository;

import com.interviewApp.interviewApp.entities.Competence;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CompetenceRepository extends JpaRepository<Competence, Long> {
}
