import { User } from "./user.model";

export interface Reclam {
    id : string;
    user : User;
    type : string;
    status : string;
    createdAt : Date;
    content : string,
    title : string
}