import { Competences } from "./competence.model";

export interface Curriculum {
    id : string;
    title : string;
    visibility : boolean;
    url : string;
    userId : string;
    competences : Competences[];
    createdAt : Date;
    file : string
}