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

    findByRecruteur(recruteurId : string){
        return this._http.get<ApiResponse<Offre[]>>(`${this.baseUrl}/recruteur/${recruteurId}`)
    }

    delete(id : string){
        return this._http.delete<ApiResponse<Offre>>(`${this.baseUrl}/${id}`)
    }

    udpate(id : string, updates : string){
        return this._http.put<ApiResponse<Offre>>(`${this.baseUrl}/${id}`, updates)
    }

    create(data : { title : string, recruteurId : string, competences : Competences[], description : string, categoryId : string  }){
        return this._http.post<ApiResponse<any>>(`${this.baseUrl}`, data)
    }


}