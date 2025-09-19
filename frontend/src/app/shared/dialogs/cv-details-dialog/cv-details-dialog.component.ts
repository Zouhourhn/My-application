import { Component, Inject, OnInit, Optional } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { SharedModule } from '../../shared/shared.module';
import { TasksService } from 'src/app/core/services/tasks.service';
import { Curriculum } from 'src/app/core/models/carriculum.model';
import { CurriculumService } from 'src/app/core/services/curriculum.service';

@Component({
  selector: 'app-cv-details-dialog',
  standalone: true,
  imports: [
    SharedModule
  ],
  templateUrl: './cv-details-dialog.component.html',
  styleUrl: './cv-details-dialog.component.scss'
})
export class CvDetailsDialogComponent implements OnInit{

  cv : Curriculum | null = null;
  loading = true;
  
  constructor(
    private _cv : CurriculumService,
    @Optional() @Inject(MAT_DIALOG_DATA) public data: any,
    public dialogRef: MatDialogRef<CvDetailsDialogComponent>,
  ){}

  ngOnInit(): void {
    if(!this.data) return;
    this._cv.findByUser(this.data.id).subscribe(
      res => {
        this.cv = res.data![0];
        this.loading = false;
      }
    )
  }
}
