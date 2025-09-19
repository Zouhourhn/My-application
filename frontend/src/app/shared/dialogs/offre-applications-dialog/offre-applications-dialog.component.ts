import { Component, Inject, OnInit, Optional } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { SharedModule } from '../../shared/shared.module';
import { OffreService } from 'src/app/core/services/offre.service';
import { Offre } from 'src/app/core/models/offre.model';
import { AuthService } from 'src/app/core/services/auth.service';
import { ApplicationService } from 'src/app/core/services/application.service';
import { Application } from 'src/app/core/models/application.model';

@Component({
  selector: 'app-offre-applications-dialog',
  standalone: true,
  imports: [
    SharedModule
  ],
  templateUrl: './offre-applications-dialog.component.html',
  styleUrl: './offre-applications-dialog.component.scss'
})
export class OffreApplicationsDialogComponent implements OnInit{

  applications : Application[] | null = null;
  loading = true;
  currentUserRole : string[];
  
  constructor(
    private _auth : AuthService,
    private _application : ApplicationService,
    @Optional() @Inject(MAT_DIALOG_DATA) public data: any,
    public dialogRef: MatDialogRef<OffreApplicationsDialogComponent>,
  ){}

  ngOnInit(): void {
    this._auth.authenticatedUser$.subscribe(
      res=>{
        this.currentUserRole = res?.roles!;
      }
    );
    if(!this.data) return;
    this._application.findByOffer(this.data.id).subscribe(
      res => {
        this.applications = res.data!;
        this.loading = false;
      }
    )
  }

  acceptApplication(appId : string){
    
  }
  declineApplication(appId : string){

  }
}
