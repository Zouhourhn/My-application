import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { switchMap, tap } from 'rxjs';
import { EmptyDataComponent } from 'src/app/components/empty-data/empty-data.component';
import { Curriculum } from 'src/app/core/models/carriculum.model';
import { AuthService } from 'src/app/core/services/auth.service';
import { CurriculumService } from 'src/app/core/services/curriculum.service';
import { AddCvDialogComponent } from 'src/app/shared/dialogs/add-cv-dialog/add-cv-dialog.component';
import { SharedModule } from 'src/app/shared/shared/shared.module';

@Component({
  selector: 'app-curriculum',
  standalone: true,
  imports: [
    SharedModule,
    EmptyDataComponent
  ],
  templateUrl: './curriculum.component.html',
  styleUrl: './curriculum.component.scss'
})
export class CurriculumComponent implements OnInit{

  constructor(
    private _auth : AuthService,
    private _curriculum : CurriculumService,
    public dialog: MatDialog,
  ){}


  currentRole : string[] | any;
  cvs : Curriculum[] = [];
  loading = true;

  ngOnInit(): void {
    this.fetchCurriculums();
  }
  
  fetchCurriculums(){
    this._auth.authenticatedUser$.pipe(
      tap(user => {
        this.currentRole = user?.roles
      }),
      switchMap(user => this._curriculum.findByUser(user?.id!))
    ).subscribe(res=>{
      this.loading = false;
      console.log(res.data)
    })
  }

  addCV(obj : any){
      const dialogRef = this.dialog.open(AddCvDialogComponent, { data : obj, width : '700px' });
      dialogRef.afterClosed().subscribe((result) => {
        // if(result && result.data){
        //   if(result.action == 'add'){
        //     this.projects = [result.data, ...this.projects];
        //     this.filteredProjects = this.projects;
        //   }
        //   if(result.action == 'update'){
        //     const index = this.projects.findIndex(e => e._id === obj._id)
        //     this.projects[index] = result.data;
        //     this.filteredProjects = [...this.projects];
        //   }
        //   this.refreshMatTable(this.filteredProjects);
        // }
      });
    }


}
