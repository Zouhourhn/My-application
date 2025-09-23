import { Component, ViewChild, ElementRef, OnInit } from '@angular/core';
import { messages } from './chat-data';
import { CommonModule } from '@angular/common';
import { NgScrollbarModule } from 'ngx-scrollbar';
import { TablerIconsModule } from 'angular-tabler-icons';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MaterialModule } from 'src/app/material.module';
import { ChatService } from 'src/app/core/services/chat.service';
import { ConversationService } from 'src/app/core/services/conversation.service';
import { AuthService } from 'src/app/core/services/auth.service';
import { EMPTY, map, switchMap, tap } from 'rxjs';
import { Conversation } from 'src/app/core/models/conversation.model';
import { Message } from 'src/app/core/models/message.model';
import { ActivatedRoute } from '@angular/router';
import { User } from 'src/app/core/models/user.model';
import { UserService } from 'src/app/core/services/users.service';

@Component({
  selector: 'app-chat',
  standalone: true,
  imports: [
    CommonModule,
    NgScrollbarModule,

    TablerIconsModule,

    FormsModule,
    ReactiveFormsModule,

    MaterialModule,
  ],
  templateUrl: './chat.component.html',
  styleUrls: ['./chat.component.scss'],
})
export class AppChatComponent implements OnInit{
  sidePanelOpened = true;
  msg = '';

  // MESSAGE
  selectedMessage: any;

  public messages: Array<any> = messages;
  selectedConversation : Conversation | null = null;
  conversations : Conversation[] = [];
  filteredConversations : Conversation[] = [];
  selectedUser : User;
  currentUserId : string;

  constructor(
    private _chat : ChatService,
    private _conversation : ConversationService,
    private _auth : AuthService,
    private _user : UserService,
    private _activatedRoute : ActivatedRoute
  ) {
    this.selectedMessage = this.messages[0];
    _chat.connect();
  }

  @ViewChild('myInput', { static: true }) myInput: ElementRef =
    Object.create(null);

    ngOnInit(): void {
      this._auth.authenticatedUser$.pipe(
        tap(user=>{
          this.currentUserId = user?.id!;
        })
      ).subscribe();
      this.fetchConversations();
      this.fetchUser();
      this.fetchCurrentConverstion()
    }

  isOver(): boolean {
    return window.matchMedia(`(max-width: 960px)`).matches;
  }
  
  fetchUser(){
    this._activatedRoute.queryParamMap.pipe(
      map(params => params.get('user')),
      switchMap(id => {
        if(!id) return EMPTY;
        return this._user.findById(id)
      })
    ).subscribe(
      res=>{
        this.selectedUser = res.data!;
        this.fetchCurrentConverstion();
      }
    )
  }

  fetchConversation(){
    if(this.selectedUser){
      this._auth.authenticatedUser$.pipe(
        map(user => user!.id),
        switchMap(id => this._conversation.findByUsers(id, this.selectedUser.id))
      ).subscribe(
        res=>{
          this.selectedConversation = res.data!;
        }
      )
    }
  }

  // tslint:disable-next-line - Disables all
  onSelect(conversation: Conversation): void {
    this.selectedConversation = conversation;
  }

  OnAddMsg(): void {
    if(this.msg == '') return;
    const payload = {
      senderId : this.currentUserId,
      content : this.msg,
      conversationId : this.selectedConversation!.id
    }
    this._conversation.sendMessage(payload).subscribe(
      res=>{
        this.selectedConversation = {
          ...this.selectedConversation,
          messages : [...this.selectedConversation!.messages, res.data!]
        } as Conversation;
        this.msg = ''
    })
  }

  getLastMessageOfConversation(c : Conversation){
    if(c.messages && c.messages.length > 0){
      return [...c.messages]
        .sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime())[0]
        .createdAt;
    }
    return null
  }

  getConversationPartner(c : Conversation){
    const u = c.participants.filter(p => p.id != this.currentUserId)[0];
    return u.firstName + " " + u.lastName;
  }

  fetchCurrentConverstion(){
    if(this.selectedUser){
      this._auth.authenticatedUser$.pipe(
        map(user => user!.id),
        switchMap(id => this._conversation.findByUsers(id, this.selectedUser.id))
      ).subscribe(
        res=>{
          this.selectedConversation = res.data!;
        }
      )
    }
  }


  fetchConversations(){
    this._auth.authenticatedUser$.pipe(
      switchMap(user=> this._conversation.findByUser(user!.id))
    ).subscribe(
      res=>{
        this.conversations = res.data!;
        if(this.conversations.length > 0){
          this.selectedConversation = this.conversations[0];
        }
      }
    )
  } 
}
