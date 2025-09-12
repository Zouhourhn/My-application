import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { environment } from "src/environments/environment.development";

@Injectable({
    providedIn : 'root'
})
export class CategoryService {

    private readonly baseUrl = `${environment.apiUrl}`;

    constructor(
        private _http :  HttpClient
    ){}

    getaAllCategories(){
        return this._http.get(`${this.baseUrl}/categorie`)
    }
    addCategory(category : any){
        return this._http.post(`${this.baseUrl}/categorie`, category)
    }
    removeCategory(id : string){
        return this._http.delete(`${this.baseUrl}/categorie/${id}`)
    }

}