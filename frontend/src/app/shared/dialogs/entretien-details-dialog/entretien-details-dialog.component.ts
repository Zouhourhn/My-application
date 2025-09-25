import { Component, Inject, OnInit, Optional } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { SharedModule } from '../../shared/shared.module';
import { CurriculumService } from 'src/app/core/services/curriculum.service';
import { Entretien } from 'src/app/core/models/entretien.model';
import { EntretienService } from 'src/app/core/services/entretien.service';

@Component({
  selector: 'app-entretien-details-dialog',
  standalone: true,
  imports: [
    SharedModule
  ],
  templateUrl: './entretien-details-dialog.component.html',
  styleUrl: './entretien-details-dialog.component.scss'
})
export class EntretienDetailsDialogComponent implements OnInit{

  entretien : Entretien | null = null;
  loading = true;
  
  constructor(
    private _entretien : EntretienService,
    @Optional() @Inject(MAT_DIALOG_DATA) public data: any,
    public dialogRef: MatDialogRef<EntretienDetailsDialogComponent>,
  ){}

  ngOnInit(): void {
    if(!this.data) return;
    this._entretien.findById(this.data.id).subscribe(
      res => {
        this.entretien = res.data!;
        this.loading = false;
      }
    )
  }
}
