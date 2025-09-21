
export interface User {
    id : string;
    fullName : string;
    firstName : string;
    lastName : string;
    phone : string;
    email : string;
    roles? : string[];
    image : string;
    DateOfBirth? : Date;
    department? : string;
    gender? : string,
    experience? : number,
    hiringDate? : Date;
    address? : string,
    title? : string,
    Billing? : string,
    presentation? : string,
    company : string;
    grade : string;
    createdAt : Date;
    enabled : boolean
}