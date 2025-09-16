import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { SharedModule } from '../../shared/shared.module';
import { AuthService } from 'src/app/core/services/auth.service';
import { MessageService } from 'src/app/core/services/message.service';
import { MatDialogRef } from '@angular/material/dialog';
import { UserService } from 'src/app/core/services/users.service';
import { EMPTY, switchMap, take } from 'rxjs';
import { AuthResponse } from 'src/app/core/models/auth-response.model';
import { ProfileService } from 'src/app/core/services/profile.service';

@Component({
  selector: 'app-update-user-details-dialog',
  standalone: true,
  imports: [
    SharedModule
  ],
  templateUrl: './update-user-details-dialog.component.html',
  styleUrl: './update-user-details-dialog.component.scss'
})
export class UpdateUserDetailsDialogComponent implements OnInit{

  form : FormGroup;
  loading = false;
  contentLoading = true;
  firstName : string;
  lastName : string;
  
  constructor(
    private _fb : FormBuilder,
    private _auth : AuthService,
    private _user : UserService,
    private _profile : ProfileService,
    private _message : MessageService,
    public dialogRef: MatDialogRef<UpdateUserDetailsDialogComponent>,
  ){}

  ngOnInit(): void {
    this.form = this._fb.group({
      firstName : ['', Validators.required],
      lastName : ['', Validators.required],
      phone : ['', Validators.required],
      address : ['', Validators.required],
      presentation : ['', Validators.required],
    });

    this._auth.authenticatedUser$.pipe(
      take(1),
      switchMap(user =>{
        if(!user) return EMPTY;
        this.firstName = user.fullName.split(" ")[0];
        this.lastName = user.fullName.split(" ")[1];
        return this._profile.findById(user.profile_id)
      })
    ).subscribe(
      res => {
        this.form.patchValue({ 
          firstName : this.firstName,
          lastName : this.lastName,
          presentation : res.data?.presentation,
          address : res.data?.address,
          phone : res.data?.phone,
        })
        this.contentLoading = false;
      }
    )
  }

  get f(){
    return this.form.controls
  }

  onSubmit(){
    this.loading = true;
    this._auth.authenticatedUser$.pipe(
      take(1),
      switchMap(user => {
        console.log(this.form.value)
        if(!user) return EMPTY;
        return this._user.updateProfile(user?.id, this.form.value)
      })
    ).subscribe(
      res => {
        this.loading = false;
        this._message.showSuccessMessage(res.message);
        let authUserOld =  this._auth.getAuthUser() as AuthResponse;
        const newAuthObject = { 
          ...authUserOld, 
          fullName : `${res.data?.firstName} ${res.data?.lastName}`
        };
        this._auth.setAuthUser(newAuthObject);
        this._auth.saveAuthToLS(newAuthObject);
        this.dialogRef.close({ event : res.data })
      }
    )
  }

}
