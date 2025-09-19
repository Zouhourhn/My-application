import { Application } from "./application.model";

export interface Entretien {
    id : string;
    lieu : string;
    date : Date;
    comment : string;
    type : string;
    createdAt : string;
    Application : Application;
}