import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { environment } from "src/environments/environment";
import { ApiResponse } from "../models/api-response.model";

@Injectable({
    providedIn : 'root'
})
export class CurriculumService {

    private readonly baseUrl = `${environment.apiUrl}/api/v1/curriculum`;

    constructor(
        private _http : HttpClient
    ){}


    findById(id : string){
        return this._http.get(`${this.baseUrl}/${id}`)
    }

    findByUser(userId : string){
        return this._http.get<ApiResponse<any>>(`${this.baseUrl}/user/${userId}`)
    }

    delete(id : string){
        return this._http.delete<ApiResponse<any>>(`${this.baseUrl}/${id}`)
    }

    udpate(id : string, updates : { title : string, url : string, visibility : boolean }){
        return this._http.put<ApiResponse<any>>(`${this.baseUrl}/${id}`, updates)
    }

    create(data : { title : string, url : string, visibility : boolean, userId : string }){
        return this._http.post<ApiResponse<any>>(`http://localhost:8080/api/v1/curriculum`, data)
    }


}