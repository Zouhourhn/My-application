import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { environment } from "src/environments/environment";
import { ApiResponse } from "../models/api-response.model";
import { Conversation } from "../models/conversation.model";
import { Message } from "../models/message.model";

@Injectable({
    providedIn : 'root'
})
export class ConversationService {
    constructor(
        private _http : HttpClient
    ){}

    private readonly baseUrl = `${environment.apiUrl}/api/v1/conversations`;


    findByUser(userId : string){
        return this._http.get<ApiResponse<Conversation[]>>(`${this.baseUrl}/user/${userId}`)
    }
    
    findByUsers(user1Id : string, user2Id : string){
        return this._http.get<ApiResponse<Conversation>>(`${this.baseUrl}/users/${user1Id}/${user2Id}`)
    }

    sendMessage(payload: { senderId : string, content : string, conversationId : string }){
        return this._http.post<ApiResponse<Message>>(`${this.baseUrl}/messages/new`, payload)
    }
}