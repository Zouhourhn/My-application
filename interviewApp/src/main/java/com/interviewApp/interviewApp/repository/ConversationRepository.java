package com.interviewApp.interviewApp.repository;

import com.interviewApp.interviewApp.entities.Conversation;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ConversationRepository extends JpaRepository<Conversation,Long> {


    @Query("SELECT c FROM Conversation c JOIN c.participants u WHERE u.id = :userId")
    List<Conversation> findAllByUserId(@Param("userId") Long userId);

    @Query(""" 
    SELECT c
    FROM Conversation c
    WHERE :user1Id IN (SELECT u.id FROM c.participants u)
      AND :user2Id IN (SELECT u.id FROM c.participants u)
    """)
    List<Conversation> findByUsers(@Param("user1Id") Long user1Id,
                                   @Param("user2Id") Long user2Id);
}
