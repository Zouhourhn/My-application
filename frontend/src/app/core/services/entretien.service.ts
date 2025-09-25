import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { environment } from "src/environments/environment";
import { ApiResponse } from "../models/api-response.model";
import { Curriculum } from "../models/carriculum.model";
import { Entretien } from "../models/entretien.model";

@Injectable({
    providedIn : 'root'
})
export class EntretienService {

    private readonly baseUrl = `${environment.apiUrl}/api/v1/entretien`;

    constructor(
        private _http : HttpClient
    ){}


    findAll(){
        return this._http.get<ApiResponse<Entretien[]>>(`${this.baseUrl}`)
    }

    
    findById(id : string){
        return this._http.get<ApiResponse<Entretien>>(`${this.baseUrl}/${id}`)
    }

    findByUser(userId : string){
        return this._http.get<ApiResponse<Entretien[]>>(`${this.baseUrl}/user/${userId}`)
    }

    findByRecruteur(recruteurId : string){
        return this._http.get<ApiResponse<Entretien[]>>(`${this.baseUrl}/recruteur/${recruteurId}`)
    }

    findByApplication(applicationId : string){
        return this._http.get<ApiResponse<Entretien>>(`${this.baseUrl}/application/${applicationId}`);
    }

    delete(id : string){
        return this._http.delete<ApiResponse<Entretien>>(`${this.baseUrl}/${id}`)
    }

    udpate(id : string, payload : { lieu : string, date : Date, type : string, applicationId : string }){
        return this._http.put<ApiResponse<any>>(`${this.baseUrl}/${id}`, payload)
    }

    create(payload : { lieu : string, date : Date, type : string, applicationId : string }){
        return this._http.post<ApiResponse<any>>(`${this.baseUrl}`, payload)
    }


}