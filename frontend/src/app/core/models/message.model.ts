import { Conversation } from "./conversation.model";
import { User } from "./user.model";

export interface Message {
    id : string;
    content : string;
    createdAt : Date;
    timestamp : Date;
    sender : User;
    conversation : Conversation
}