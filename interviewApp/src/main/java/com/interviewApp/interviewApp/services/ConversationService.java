package com.interviewApp.interviewApp.services;

import com.interviewApp.interviewApp.dtos.MessageDto;
import com.interviewApp.interviewApp.dtos.NewMessageRequest;
import com.interviewApp.interviewApp.entities.Conversation;
import com.interviewApp.interviewApp.entities.ConversationDto;
import com.interviewApp.interviewApp.entities.Message;
import com.interviewApp.interviewApp.entities.User;
import com.interviewApp.interviewApp.exception.EntityNotFoundException;
import com.interviewApp.interviewApp.repository.ConversationRepository;
import com.interviewApp.interviewApp.repository.MessageRepository;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class ConversationService {
    @Autowired
    private ConversationRepository conversationRepository;
    @Autowired
    private UserService userService;

    @Autowired
    private MessageService messageService;

    @Autowired
    private MessageRepository messageRepository;

    public ConversationDto save(Conversation conversation) {
        Conversation saved =  conversationRepository.save(conversation);
        return ConversationDto.fromEntity(saved);
    }

    public ConversationDto findById(Long id) {
        Conversation conversation =  conversationRepository.findById(id).orElseThrow(()->new EntityNotFoundException("Conversation not found"));
        return ConversationDto.fromEntity(conversation);
    }

    public MessageDto sendMessage(NewMessageRequest request) {
        Conversation conversation =  conversationRepository.findById(request.getConversationId()).orElseThrow(()->new EntityNotFoundException("Conversation not found"));
        Message message = new Message();
        message.setContent(request.getContent());
        User user = userService.findUserDtoById(request.getSenderId());
        message.setSender(user);
        message.setConversation(conversation);
        Message saved = messageRepository.save(message);
        conversation.getMessages().add(saved);
        conversationRepository.save(conversation);
        return MessageDto.fromEntity(saved);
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

    public ConversationDto findByUsers(Long user1Id, Long user2Id) {
        List<Conversation> conversations =  conversationRepository.findByUsers(user1Id, user2Id);
        if(conversations.isEmpty()){
            Conversation newConversation = new Conversation();
            newConversation.setTitle("New Conversation");
            User user1 = userService.findUserDtoById(user1Id);
            User user2 = userService.findUserDtoById(user2Id);
            newConversation.getParticipants().add(user1);
            newConversation.getParticipants().add(user2);
            Conversation saved = conversationRepository.save(newConversation);
            return ConversationDto.fromEntity(saved);
        }
        Conversation conversation = conversations.get(0);
        List<Message> messages = messageService.findByConversationEntity(conversation.getId());
        conversation.setMessages(messages);
        return ConversationDto.fromEntity(conversation);
    }
}
