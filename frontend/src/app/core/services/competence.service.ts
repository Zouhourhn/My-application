import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { environment } from "src/environments/environment";
import { ApiResponse } from "../models/api-response.model";
import { Curriculum } from "../models/carriculum.model";

@Injectable({
    providedIn : 'root'
})
export class CompetenceService {

    private readonly baseUrl = `${environment.apiUrl}/api/v1/competences`;

    constructor(
        private _http : HttpClient
    ){}


    findById(id : string){
        return this._http.get<ApiResponse<Curriculum>>(`${this.baseUrl}/${id}`)
    }

    findByCv(userId : string){
        return this._http.get<ApiResponse<any>>(`${this.baseUrl}/cv/${userId}`)
    }

    delete(id : string){
        return this._http.delete<ApiResponse<Curriculum>>(`${this.baseUrl}/${id}`)
    }

    udpate(id : string, updates : string){
        return this._http.put<ApiResponse<any>>(`${this.baseUrl}/${id}`, updates)
    }

    create(title : string, cvId : string){
        return this._http.post<ApiResponse<any>>(`${this.baseUrl}`, { title, cvId })
    }


}