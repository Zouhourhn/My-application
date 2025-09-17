import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { environment } from "src/environments/environment";
import { ApiResponse } from "../models/api-response.model";
import { Category } from "../models/category.model";

@Injectable({
    providedIn : 'root'
})
export class CategoryService {

    private readonly baseUrl = `${environment.apiUrl}/api/v1/categories`;

    constructor(
        private _http : HttpClient
    ){}


    findById(id : string){
        return this._http.get<ApiResponse<Category>>(`${this.baseUrl}/${id}`)
    }
    
    findAll(){
        return this._http.get<ApiResponse<Category[]>>(`${this.baseUrl}`)
    }

    delete(id : string){
        return this._http.delete<ApiResponse<Category>>(`${this.baseUrl}/${id}`)
    }

    udpate(id : string, title : string){
        return this._http.put<ApiResponse<any>>(`${this.baseUrl}/${id}`, title)
    }

    create(title : string){
        return this._http.post<ApiResponse<any>>(`${this.baseUrl}`, title)
    }


}