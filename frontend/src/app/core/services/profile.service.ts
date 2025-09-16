import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { environment } from "src/environments/environment";
import { ApiResponse } from "../models/api-response.model";
import { Profile } from "../models/profile.model";

@Injectable({
    providedIn : "root"
})
export class ProfileService {

    constructor(
        private _http : HttpClient
    ){}

    private readonly baseUrl = `${environment.apiUrl}/api/v1/profile`;


    findById(id : string){
        return this._http.get<ApiResponse<Profile>>(`${this.baseUrl}/${id}`);
    }

    update(id : string, data : Profile){
        return this._http.post<ApiResponse<Profile>>(`${this.baseUrl}/${id}`, data);
    }
}