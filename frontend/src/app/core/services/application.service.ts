import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { environment } from "src/environments/environment";
import { ApiResponse } from "../models/api-response.model";
import { Application } from "../models/application.model";

@Injectable({
    providedIn : 'root'
})
export class ApplicationService {

    private readonly baseUrl = `${environment.apiUrl}/api/v1/applications`;

    constructor(
        private _http : HttpClient
    ){}


    findById(id : string){
        return this._http.get<ApiResponse<Application>>(`${this.baseUrl}/${id}`)
    }

    
    findByUser(userId : string){
        return this._http.get<ApiResponse<Application[]>>(`${this.baseUrl}/user/${userId}`)
    }
    
    findByRecruteur(recruteurId : string){
        return this._http.get<ApiResponse<Application[]>>(`${this.baseUrl}/recruteur/${recruteurId}`)
    }

    findByOffer(offerId : string){
        return this._http.get<ApiResponse<Application[]>>(`${this.baseUrl}/offer/${offerId}`)
    }
    
    findAll(){
        return this._http.get<ApiResponse<Application[]>>(`${this.baseUrl}`)
    }

    delete(id : string){
        return this._http.delete<ApiResponse<Application>>(`${this.baseUrl}/${id}`)
    }

    decline(id : string){
        return this._http.delete<ApiResponse<Application>>(`${this.baseUrl}/${id}/decline`)
    }

    apply(payload :  { comment : string, cvId : string, userId : string, offerId : string }){
        return this._http.post<ApiResponse<any>>(`${this.baseUrl}/apply`, payload)
    }

    cancel(userId : string, offerId : string){
        return this._http.delete<ApiResponse<any>>(`${this.baseUrl}/user/${userId}/offer/${offerId}`)
    }


}