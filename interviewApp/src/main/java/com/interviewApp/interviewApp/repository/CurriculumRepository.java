package com.interviewApp.interviewApp.repository;

import com.interviewApp.interviewApp.entities.Curriculum;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface CurriculumRepository extends JpaRepository<Curriculum, Long> {
    @Query("SELECT c FROM Curriculum c WHERE c.user.id = :userId")
    List<Curriculum> findByUser(@Param("userId") Long userId);
}
