import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { environment } from "src/environments/environment";
import { ApiResponse } from "../models/api-response.model";
import { Reclam } from "../models/reclam.model";

@Injectable({
    providedIn : 'root'
})
export class ReclamService {

    private readonly baseUrl = `${environment.apiUrl}/api/v1/reclamations`;

    constructor(
        private _http : HttpClient
    ){}


    findById(id : string){
        return this._http.get<ApiResponse<Reclam>>(`${this.baseUrl}/${id}`)
    }
    
    findAll(){
        return this._http.get<ApiResponse<Reclam[]>>(`${this.baseUrl}`)
    }

    findByUser(userId : string){
        return this._http.get<ApiResponse<Reclam[]>>(`${this.baseUrl}/user/${userId}`)
    }

    delete(id : string){
        return this._http.delete<ApiResponse<Reclam>>(`${this.baseUrl}/${id}`)
    }

    udpate(id : string, payload : { content : string, userId : string, type : string }){
        return this._http.put<ApiResponse<any>>(`${this.baseUrl}/${id}`, payload)
    }

    udpateStatus(id : string, payload : { status : string }){
        return this._http.put<ApiResponse<any>>(`${this.baseUrl}/${id}/status`, payload)
    }

    create(payload : { content : string, userId : string, type : string }){
        return this._http.post<ApiResponse<any>>(`${this.baseUrl}`, payload)
    }

    resolve(id : string, status : string){
        return this._http.patch<ApiResponse<any>>(`${this.baseUrl}/${id}/resolve`, status)
    }


}