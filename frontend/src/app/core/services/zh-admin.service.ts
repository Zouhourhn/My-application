import { Injectable } from "@angular/core";
import { environment } from "src/environments/environment.development";

@Injectable({
    providedIn : 'root'
})
export class ZHAdminService {

    private readonly baseUrl = `${environment.apiUrl}/api/v1/auth`;

}