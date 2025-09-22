package com.interviewApp.interviewApp.repository;

import com.interviewApp.interviewApp.entities.Reclamation;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ReclamationRepository extends JpaRepository<Reclamation, Long> {
    @Query("select r from Reclamation r where r.user.id = :userId")
    List<Reclamation>  findByUser(Long userId);
}
