package com.interviewApp.interviewApp.repository;

import com.interviewApp.interviewApp.entities.Category;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface CategoryRepository extends JpaRepository<Category, Long> {
    @Query("SELECT u FROM Category u WHERE u.title = :title")
    Optional<Category> findByTitle(String title);
}
