import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { EMPTY, switchMap, tap } from 'rxjs';
import { LoaderComponent } from 'src/app/components/loader/loader.component';
import { AuthService } from 'src/app/core/services/auth.service';
import { MessageService } from 'src/app/core/services/message.service';
import { ProfileService } from 'src/app/core/services/profile.service';
import { UserService } from 'src/app/core/services/users.service';
import { UpdateUserDetailsDialogComponent } from 'src/app/shared/dialogs/update-user-details-dialog/update-user-details-dialog.component';
import { UploadImageDialogComponent } from 'src/app/shared/dialogs/upload-image-dialog/upload-image-dialog.component';
import { SharedModule } from 'src/app/shared/shared/shared.module';
import { environment } from 'src/environments/environment.development';

@Component({
  selector: 'app-account-settings-profile',
  standalone: true,
  imports: [
    SharedModule,
    LoaderComponent
    
  ],
  templateUrl: './account-settings-profile.component.html',
  styleUrl: './account-settings-profile.component.scss'
})
export class AccountSettingsProfileComponent implements OnInit {
  
  constructor(
    public dialog: MatDialog,
    public _message: MessageService,
    public _auth: AuthService,
    public _user: UserService,
    private _profile : ProfileService
  ){}

  currentUserImage : string | null = null;
  filesUrl = environment.filesUrl;
  currentUser : any | null = null;
  loading = false;

  ngOnInit(): void {
    this.initUser();
  }

  initUser(){
    this._auth.authenticatedUser$.pipe(
      switchMap(user => {
        if(!user) return EMPTY;
        this.currentUser = user;
        return this._profile.findById(user?.profile_id)
      })
    ).subscribe(
      res => {
        this.loading = false;
        this.currentUser = { ...this.currentUser, ...res.data }
      }
    )
  }

  openEditProfile(){
    const dialogRef = this.dialog.open(UpdateUserDetailsDialogComponent, {});

    dialogRef.afterClosed().subscribe((result) => {
      if(!result || !result.event) return;
      // console.log(result.event)
      this.currentUser = { ...this.currentUser, ...result.event }
    })
  }

  changeImage(){
    const dialogRef = this.dialog.open(UploadImageDialogComponent, {});
    dialogRef.afterClosed().subscribe((result) => {
      if(!result) return;
      this.currentUserImage = result.data
    })            
  }
}
