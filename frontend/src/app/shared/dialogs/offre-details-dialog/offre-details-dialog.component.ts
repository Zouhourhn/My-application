import { Component, Inject, OnInit, Optional } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { SharedModule } from '../../shared/shared.module';
import { OffreService } from 'src/app/core/services/offre.service';
import { Offre } from 'src/app/core/models/offre.model';
import { AuthService } from 'src/app/core/services/auth.service';

@Component({
  selector: 'app-offre-details-dialog',
  standalone: true,
  imports: [
    SharedModule
  ],
  templateUrl: './offre-details-dialog.component.html',
  styleUrl: './offre-details-dialog.component.scss'
})
export class OffreDetailsDialogComponent implements OnInit{

  offre : Offre | null = null;
  loading = true;
  currentUserRole : string[];
  
  constructor(
    private _auth : AuthService,
    private _offre : OffreService,
    @Optional() @Inject(MAT_DIALOG_DATA) public data: any,
    public dialogRef: MatDialogRef<OffreDetailsDialogComponent>,
  ){}

  ngOnInit(): void {
    this._auth.authenticatedUser$.subscribe(
      res=>{
        this.currentUserRole = res?.roles!;
      }
    );
    if(!this.data) return;
    this._offre.findById(this.data.id).subscribe(
      res => {
        this.offre = res.data!;
        this.loading = false;
      }
    )
  }
}
