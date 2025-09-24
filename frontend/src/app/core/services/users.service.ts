import { Injectable } from "@angular/core";
import { BehaviorSubject, map } from "rxjs";
import { AuthResponse } from "../models/auth-response.model";
import { HttpClient } from "@angular/common/http";
import { Router } from "@angular/router";
import { ApiResponse } from "../models/api-response.model";
import { environment } from "src/environments/environment.development";
import { User } from "../models/user.model";

@Injectable({
    providedIn : 'root'
})
export class UserService {

    constructor(private _http: HttpClient,
        private _router: Router,
      ) { }

    private authenticatedUserSubject = new BehaviorSubject<AuthResponse | null>(null);
    authenticatedUser$ = this.authenticatedUserSubject.asObservable();

    readonly PMA_APP_KEY = "PMA_APP_KEY"
    private tokenExpirationTimer: any;

    private readonly baseUrl = `${environment.apiUrl}/api/v1/users`;


    getLoggedUser() {
      return this.authenticatedUserSubject.value;
    }


    //update password
  updatePassword(id : string, data : any) {
    return this._http.patch<ApiResponse<any>>(`${this.baseUrl}/${id}/password`, data);
  }

  changeRole(id : string, role : String){
    return this._http.patch<ApiResponse<User>>(`${this.baseUrl}/${id}/role`, { role }).pipe(
      map(res=>({
        message : res.message,
        data : {
          ...res.data,
          image : `${environment.userImagesUrl}/${res.data!.image}`
        } as User
      }))
    )
  }

  addUser(data : any) {
    return this._http.post<ApiResponse<User>>(`${this.baseUrl}`, data);
  }

  fetchUsersOverview(){
    return this._http.get<ApiResponse<{ engineers : number, clients : number, leaders : number }>>(`${this.baseUrl}/roles/overview`);
  }
  
  updateUser(id : string, data : any) {
    return this._http.put<ApiResponse<User>>(`${this.baseUrl}/${id}`, data);
  }

  //switchRoles
  switchRoles(){
    const currentUser =  localStorage.getItem("CurrentUser");
    if(currentUser == null || currentUser == undefined){
      return;
    }
    
    let new_role;
    const currentRole = JSON.parse(currentUser).roles[0];
    new_role = currentRole === 'ENGINEER' ? 'TEAM LEADER' : 'ENGINEER';
    
    return this._http.post(`${this.baseUrl}/roles/switch`,
      { 
        userId : this.getLoggedUser()?.id, 
        role : new_role 
      }
    );
  }

  updateProfile(id : string, data : {phone : string, presentation : string, address : string, firstsName : string, lastName : string }){
    return this._http.put<ApiResponse<User>>(`${this.baseUrl}/${id}`, data);
  }

  updateuserRole(id: any, data : any){
    return this._http.patch(`${this.baseUrl}/update-roles/${id}`, data);
  }
  forgotpasswd(email : string){
    return this._http.post<{ message : string }>(`${this.baseUrl}/forgotPassword`, email);
  }
  checkpass(data : any){
    return this._http.post(`${this.baseUrl}/checkpass`, data);
  }
  validateCode(data : any){
    return this._http.post<{ message : string }>(`${this.baseUrl}/validateCode`, data);
  }
  changePswdAutorisation(id: any){
    return this._http.get(`${this.baseUrl}/changePswdAutorisation/${id}`);
  }
  change_psw(data : any){
    return this._http.patch<{ message : string }>(`${this.baseUrl}/changePwd`, data);
  }
  enableUser(id : string){
    return this._http.get<ApiResponse<User>>(`${this.baseUrl}/${id}/enable`);
  }
  getallUsers(){
    return this._http.get<ApiResponse<User[]>>(`${this.baseUrl}/getall`);
  }
  fetchDisabled(filter? : { id? : string, roles? : string }){
    let url = `${this.baseUrl}/disabled?`;
    if(filter){
      if (filter.id) url += `id=${filter.id}&`;
      if (filter.roles) url += `roles=${filter.roles}&`;
    }
    return this._http.get<ApiResponse<User[]>>(`${url}`)
  }
  disableUser(id : string){
    return this._http.get<ApiResponse<User>>(`${this.baseUrl}/${id}//enable`)
  }
  findAll(filter? : { id? : string, roles? : string[] }){
    let url = `${this.baseUrl}?`;
    if(filter){
      if (filter.id) url += `id=${filter.id}&`;
      if (filter.roles) url += `roles=${filter.roles.join('-')}&`;
    }

    return this._http.get<ApiResponse<{ users :  User[], total : number}>>(`${url}`);
  }
  findMyClients(id : string){
    let url = `${this.baseUrl}/${id}/clients`;
    return this._http.get<ApiResponse<User[]>>(`${url}`);
  }
  findTeamLeaderClients(id : string){
    let url = `${this.baseUrl}/leader/${id}/clients`;
    return this._http.get<ApiResponse<User[]>>(`${url}`);
  }
  filter(data : any){
    return this._http.post(`${this.baseUrl}/filter`, data);
  }
  searchUsers(data : any){
    return this._http.post(`${this.baseUrl}/search`, data);

  }
  deleteUser(id: any){
    return this._http.patch<{ message : string, data : { id : string } }>(`${this.baseUrl}/${id}`, {});
  }
  findById(id: any){
    let url = `${this.baseUrl}/${id}`;
    return this._http.get<ApiResponse<User>>(`${url}`)
  }
  getallEngineer() {
    return this._http.get<User[]>(`${this.baseUrl}/getAllEng`);
  }
  getEngineer(){
    return this._http.get<User[]>(`${this.baseUrl}/getEngi`);
  }
  getAllEngineersAndTeamLeaders(){
    return this._http.get<User[]>(`${this.baseUrl}/getAllEngineersAndTeamLeaders`);
  }
  getallCient(){
    return this._http.get<[]>(`${this.baseUrl}/getAllClient`);

  }
  getallTeamLeader(){
    return this._http.get<[]>(`${this.baseUrl}/getAllTeamLeader`);

  }
  sendMail(data : any){
    return this._http.post(`${this.baseUrl}/email`, data);
  }    

  //========================== new methods
    fetchUsers(filter : { roles : string}){
      let url = `${this.baseUrl}?`;
      if(filter){
        if (filter.roles) url += `roles=${filter.roles}&`;
      }
      return this._http.get<ApiResponse<User[]>>(`${url}`);
    }
  }