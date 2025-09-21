package com.interviewApp.interviewApp.repository;

import com.interviewApp.interviewApp.entities.Message;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface MessageRepository extends JpaRepository<Message,Long> {

    List<Message> findByConversationIdOrderByTimestampAsc(Long conversationId);
}
