import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { environment } from "src/environments/environment.development";
import { map } from "rxjs";

@Injectable({
    providedIn : 'root'
})
export class FilesService {

    constructor(private _http: HttpClient) { }

    private readonly baseUrl = `${environment.apiUrl}/api/v1/files`;

    downloadFile(filename: string) {
    this._http.get(`${environment.apiUrl}/api/files/download/${filename}`, { responseType: 'blob' })
        .subscribe((blob: Blob) => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
        });
    }
}