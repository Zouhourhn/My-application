package com.interviewApp.interviewApp.services;

import com.interviewApp.interviewApp.entities.Conversation;
import com.interviewApp.interviewApp.entities.ConversationDto;
import com.interviewApp.interviewApp.exception.EntityNotFoundException;
import com.interviewApp.interviewApp.repository.ConversationRepository;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class ConversationService {
    private ConversationRepository conversationRepository;

    public ConversationDto save(Conversation conversation) {
        Conversation saved =  conversationRepository.save(conversation);
        return ConversationDto.fromEntity(saved);
    }

    public ConversationDto findById(Long id) {
        Conversation conversation =  conversationRepository.findById(id).orElseThrow(()->new EntityNotFoundException("Conversation not found"));
        return ConversationDto.fromEntity(conversation);
    }

    public ConversationDto delete(Long id) {
        Conversation conversation =  conversationRepository.findById(id).orElseThrow(()->new EntityNotFoundException("Conversation not found"));
        conversationRepository.delete(conversation);
        return ConversationDto.fromEntity(conversation);
    }

    public ConversationDto updateTitle(Long id, String title) {
        Conversation conversation =  conversationRepository.findById(id).orElseThrow(()->new EntityNotFoundException("Conversation not found"));
        conversation.setTitle(title);
        Conversation updated = conversationRepository.save(conversation);
        return ConversationDto.fromEntity(updated);
    }

    public List<ConversationDto> findByUser(Long id) {
        List<Conversation> conversations =  conversationRepository.findAllByUserId(id);
        return conversations.stream().map(ConversationDto::fromEntity).toList();
    }
}
