import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { environment } from "src/environments/environment";
import { ApiResponse } from "../models/api-response.model";
import { Offre } from "../models/offre.model";
import { Competences } from "../models/competence.model";

@Injectable({
    providedIn : 'root'
})
export class OffreService {

    private readonly baseUrl = `${environment.apiUrl}/api/v1/offres`;

    constructor(
        private _http : HttpClient
    ){}


    findById(id : string){
        return this._http.get<ApiResponse<Offre>>(`${this.baseUrl}/${id}`)
    }

    findAll(filter? : { open : boolean, category : string }){
        let url = `${this.baseUrl}?`;
        if(filter){
            if (filter.open) url += `open=${filter.open}&`;
            if (filter.category) url += `category=${filter.category}&`;
        }
        return this._http.get<ApiResponse<Offre[]>>(`${url}`)
    }

    findByRecruteur(recruteurId : string){
        return this._http.get<ApiResponse<Offre[]>>(`${this.baseUrl}/recruteur/${recruteurId}`)
    }

    delete(id : string){
        return this._http.delete<ApiResponse<Offre>>(`${this.baseUrl}/${id}`)
    }

    udpate(id : string, updates : any){
        return this._http.put<ApiResponse<Offre>>(`${this.baseUrl}/${id}`, updates)
    }

    create(data : { title : string, recruteurId : string, competences : String[], description : string, categoryId : string  }){
        return this._http.post<ApiResponse<any>>(`${this.baseUrl}`, data)
    }

    postuler(offerId : string, userId : string){
        return this._http.get<ApiResponse<Offre>>(`${this.baseUrl}/${offerId}/user/${userId}/apply`)
    }

    annulerPostule(offerId : string, userId : string){
        return this._http.delete<ApiResponse<Offre>>(`${this.baseUrl}/${offerId}/user/${userId}/apply`)
    }

    findByUser(userId : string){
        return this._http.get<ApiResponse<Offre[]>>(`${this.baseUrl}/user/${userId}`)
    }


}