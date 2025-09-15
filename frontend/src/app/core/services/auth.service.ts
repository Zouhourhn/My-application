import { Injectable } from "@angular/core";
import { BehaviorSubject } from "rxjs";
import { AuthResponse } from "../models/auth-response.model";
import { HttpClient } from "@angular/common/http";
import { Router } from "@angular/router";
import { ApiResponse } from "../models/api-response.model";
import { environment } from "src/environments/environment.development";

@Injectable({
    providedIn : 'root'
})
export class AuthService {

    constructor(private _http: HttpClient,
        private _router: Router,
      ) { }

    private authenticatedUserSubject = new BehaviorSubject<AuthResponse | null>(null);
    authenticatedUser$ = this.authenticatedUserSubject.asObservable();

    readonly INTERVIEWI_APP_KEY = "INTERVIEWI_APP_KEY"
    private tokenExpirationTimer: any;

    private readonly baseUrl = `${environment.apiUrl}/api/v1/auth`;


    getAuthUser(){
        return this.authenticatedUserSubject.value;
    }

    setAuthUser(user : AuthResponse | null){
      this.authenticatedUserSubject.next(user);
    }

    login(auth : any) {
        return this._http.post<ApiResponse<AuthResponse>>(`${this.baseUrl}/authenticate`, auth);
      }
    signup(data: any) {
      return this._http.post<ApiResponse<{ message : string }>>(`${this.baseUrl}/register`, data);
    }

    saveAuthToLS(data: AuthResponse) {
      localStorage.setItem(this.INTERVIEWI_APP_KEY, JSON.stringify(data))
    }

    loadAuthFromLS(): AuthResponse | null {
      let auth = localStorage.getItem(this.INTERVIEWI_APP_KEY);
      if (auth) {
        return JSON.parse(auth);
      }
      return null;
    }

    autoLogin() {
      let auth = this.loadAuthFromLS();
      if (auth != null) {
        this.authenticatedUserSubject.next(auth);
        // this.redirectUser();
      }
    }
      
    redirectUser(){
      let route = '/auth';
      const roles = this.getAuthUser()?.roles;
      if(roles && roles.length){
        switch (roles![0].toUpperCase()) {
          case 'ADMIN':
            route = `/admin/dashboard`
            break;
          case 'RECRUTEUR':
            route = "/recruteur/dashboard"
            break;
          case 'USER':
            route = `/user/dashboard`
            break;
            default:
              route = "/auth"
        }
      }
      this._router.navigate([route])      
    }

    logout() {
      this.authenticatedUserSubject.next(null);
      localStorage.removeItem(this.INTERVIEWI_APP_KEY);
      this._router.navigateByUrl("/auth")
    }

    autoLogout(expirationDuration: number) {
      this.tokenExpirationTimer = setTimeout(() => {
        this.logout();
      //   this._toast.setSuccess("Token expired, you're logged out")
      }, expirationDuration);
    }

    forgotPassword(email : string){
      return this._http.post(`${this.baseUrl}/forgotPassword`, { email })
    }

    validateCode(code : string){
      return this._http.post(`${this.baseUrl}/validateCode`, { code })
    }
    
    resetPassword(data : { code : string, newPassword : string, confirmNewPassword : string }){
      return this._http.post(`${this.baseUrl}/reset-password`, data)
    }
    }