package com.interviewApp.interviewApp.services;

import com.interviewApp.interviewApp.dtos.MessageDto;
import com.interviewApp.interviewApp.dtos.NewMessageRequest;
import com.interviewApp.interviewApp.entities.Message;
import com.interviewApp.interviewApp.entities.User;
import com.interviewApp.interviewApp.exception.EntityNotFoundException;
import com.interviewApp.interviewApp.repository.MessageRepository;
import com.interviewApp.interviewApp.repository.UserRepository;
import lombok.AllArgsConstructor;
import lombok.NoArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@NoArgsConstructor
@AllArgsConstructor
public class MessageService {
    @Autowired
    private MessageRepository messageRepository;
    @Autowired
    private UserRepository userRepository;

    public MessageDto save(NewMessageRequest request) {
        Message message = new Message();
        message.setContent(request.getContent());
        User user = userRepository.findById(request.getSenderId()).orElseThrow(()->new EntityNotFoundException("User not found"));
        message.setSender(user);
        messageRepository.save(message);
        return MessageDto.fromEntity(message);
    }

    public MessageDto delete(Long id) {
        Message message = messageRepository.findById(id).orElseThrow(()->new EntityNotFoundException("Message not found"));
        messageRepository.delete(message);
        return MessageDto.fromEntity(message);
    }

    public List<MessageDto> findByConversation(Long conversationId) {
        return messageRepository.findByConversationIdOrderByTimestampAsc(conversationId).stream().map(MessageDto::fromEntity).toList();
    }

    public List<Message> findByConversationEntity(Long conversationId) {
        return messageRepository.findByConversationIdOrderByTimestampAsc(conversationId);
    }
}
