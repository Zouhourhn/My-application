import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
// import * as SockJS from 'sockjs-client'
// import { Client } from '@stomp/stompjs';
import { BehaviorSubject, Subject } from 'rxjs';
import { environment } from 'src/environments/environment';
import { ApiResponse } from '../models/api-response.model';
import { Message } from '../models/message.model';

@Injectable({
    providedIn: 'root'
})
export class ChatService {
    // private stompClient : Client | null = null;
    private messageSubject = new Subject<any>();
    messagesSubject =  new BehaviorSubject<any[]>([]);
    messages$ = this.messagesSubject.asObservable();

    private readonly baseUrl = `${environment.apiUrl}/api/v1/messages`;
    
        constructor(
            private _http : HttpClient
        ){}
    


    findByConversation(conversationId : string){
        return this._http.get<ApiResponse<Message[]>>(`${this.baseUrl}/conversation/${conversationId}`)
    }

    //connect with socket
    connect() {
        // const socket = new SockJS('http://localhost:8080/ws');
        // this.stompClient = new Client({
        //     webSocketFactory : ()=> socket,
        //     reconnectDelay : 5000,
        //     debug : (str)=>{
        //         console.log(str)
        //     }
        // });
        // this.stompClient.onConnect = (frame)=>{
        //     console.log("Socket connected...");
        // }
        // this.stompClient.subscribe("/topic/messages", (message) => {
        //     const parsedMessage = JSON.parse(message.body).messageContent;
        //     this.addMessage(parsedMessage);
        // })
        // //hanlde error repoerted by the stomp server
        // this.stompClient.onStompError = frame => {
        //     console.log("Broker reported error", frame.headers['message'])
        //     console.log("Additional details", frame.body)
        // }

        //activate the client, initialize connection
        // this.stompClient.activate();
    }

    // addMessage(message : any){
    //     this.messagesSubject.next([...this.messagesSubject.value, message])
    // }


    // sendMessage(message: any) {
    //     if(this.stompClient?.connected){
    //         this.stompClient.publish({
    //             destination : "/app/message",
    //             body : JSON.stringify({ messageContent : message })
    //         })
    //     }
    // }
}
