import { Application } from "./application.model";
import { Competences } from "./competence.model";
import { User } from "./user.model";

export interface Offre{
    id : string;
    title : string;
    createdAt : Date;
    updatedAt : Date;
    recruteur : User;
    description : string;
    applications : Application[];
    competences : Competences[]
}