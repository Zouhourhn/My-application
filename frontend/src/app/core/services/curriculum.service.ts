import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { environment } from "src/environments/environment";
import { ApiResponse } from "../models/api-response.model";
import { Curriculum } from "../models/carriculum.model";

@Injectable({
    providedIn : 'root'
})
export class CurriculumService {

    private readonly baseUrl = `${environment.apiUrl}/api/v1/cvs`;

    constructor(
        private _http : HttpClient
    ){}


    findById(id : string){
        return this._http.get<ApiResponse<Curriculum>>(`${this.baseUrl}/${id}`)
    }

    //returns a list of cvs
    findByUser(userId : string){
        return this._http.get<ApiResponse<Curriculum[]>>(`${this.baseUrl}/user/${userId}`)
    }

    delete(id : string){
        return this._http.delete<ApiResponse<Curriculum>>(`${this.baseUrl}/${id}`)
    }

    udpate(id : string, updates : { title : string, url : string, visibility : boolean }){
        return this._http.put<ApiResponse<any>>(`${this.baseUrl}/${id}`, updates)
    }

    create(data : { title : string, url : string, visibility : boolean, userId : string }){
        return this._http.post<ApiResponse<any>>(`${this.baseUrl}`, data)
    }


}