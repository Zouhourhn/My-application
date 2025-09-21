package com.interviewApp.interviewApp.repository;

import com.interviewApp.interviewApp.entities.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.Collection;
import java.util.List;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {


    @Query("SELECT u FROM User u WHERE u.enabled = true")
    List<User> findAll();

    @Query("SELECT u FROM User u WHERE u.email = :email")
    User findByEmail(String email);

    @Query("SELECT u from User u where u.roles= :roles and u.enabled = true")
    List<User> findAllByRole(String roles);

    @Query("SELECT u from User u where u.roles= :roles and u.enabled = false")
    List<User> findAllDisabled(String roles);
}
