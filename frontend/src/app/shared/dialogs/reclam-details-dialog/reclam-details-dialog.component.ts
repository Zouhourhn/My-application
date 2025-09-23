import { Component, Inject, OnInit, Optional } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { SharedModule } from '../../shared/shared.module';
import { Offre } from 'src/app/core/models/offre.model';
import { AuthService } from 'src/app/core/services/auth.service';
import { ReclamService } from 'src/app/core/services/reclam.service';
import { Reclam } from 'src/app/core/models/reclam.model';

@Component({
  selector: 'app-reclam-details-dialog',
  standalone: true,
  imports: [
    SharedModule
  ],
  templateUrl: './reclam-details-dialog.component.html',
  styleUrl: './reclam-details-dialog.component.scss'
})
export class ReclamDetailsDialogComponent implements OnInit{

  reclam : Reclam | null = null;
  loading = true;
  currentUserRole : string[];
  
  constructor(
    private _auth : AuthService,
    private _reclam : ReclamService,
    @Optional() @Inject(MAT_DIALOG_DATA) public data: any,
    public dialogRef: MatDialogRef<ReclamDetailsDialogComponent>,
  ){}

  ngOnInit(): void {
    this._auth.authenticatedUser$.subscribe(
      res=>{
        this.currentUserRole = res?.roles!;
      }
    );
    if(!this.data) return;
    this._reclam.findById(this.data.id).subscribe(
      res => {
        this.reclam = res.data!;
        this.loading = false;
      }
    )
  }
}
