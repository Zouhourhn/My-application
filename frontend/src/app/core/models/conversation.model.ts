import { Message } from "./message.model";
import { User } from "./user.model";

export interface Conversation {
    id : string;
    title : string;
    messages : Message[];
    participants : User[]
}