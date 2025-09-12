import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { environment } from "src/environments/environment.development";

@Injectable({
    providedIn : 'root'
})
export class ZHAdminService {

    private readonly baseUrl = `${environment.apiUrl}`;

    constructor(
        private _http :  HttpClient
    ){}

    getAllAdmins(){
        return this._http.get(`${this.baseUrl}/admin`)
    }

}