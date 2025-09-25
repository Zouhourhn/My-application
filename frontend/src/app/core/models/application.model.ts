import { Curriculum } from "./carriculum.model";
import { Offre } from "./offre.model";
import { User } from "./user.model";

export interface Application {
    id : string;
    user : User;
    offre : Offre;
    createdAt : Date;
    comment : string;
    curriculum : Curriculum
}