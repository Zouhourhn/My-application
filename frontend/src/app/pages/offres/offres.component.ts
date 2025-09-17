import { Component, OnInit, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { switchMap, tap } from 'rxjs';
import { EmptyDataComponent } from 'src/app/components/empty-data/empty-data.component';
import { Curriculum } from 'src/app/core/models/carriculum.model';
import { Offre } from 'src/app/core/models/offre.model';
import { AuthService } from 'src/app/core/services/auth.service';
import { CompetenceService } from 'src/app/core/services/competence.service';
import { CurriculumService } from 'src/app/core/services/curriculum.service';
import { OffreService } from 'src/app/core/services/offre.service';
import { AddCcompetenceDialogComponent } from 'src/app/shared/dialogs/add-competence-dialog/add-competence-dialog.component';
import { AddCvDialogComponent } from 'src/app/shared/dialogs/add-cv-dialog/add-cv-dialog.component';
import { ConfirmDeleteDialogComponent } from 'src/app/shared/dialogs/confirm-delete-dialog/confirm-delete-dialog.component';
import { CvDetailsDialogComponent } from 'src/app/shared/dialogs/cv-details-dialog/cv-details-dialog.component';
import { SharedModule } from 'src/app/shared/shared/shared.module';

@Component({
  selector: 'app-offres',
  standalone: true,
  imports: [
    SharedModule,
    EmptyDataComponent
  ],
  templateUrl: './offres.component.html',
  styleUrl: './offres.component.scss'
})
export class OffresComponent implements OnInit{

  constructor(
    private _auth : AuthService,
    private _offres : OffreService,
    public dialog: MatDialog,
  ){}

  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator = Object.create(null);

  showEditButton : boolean;
  currentRole : string[] | any;
  offres : Offre[] = [];
  filteredOffres : Offre[] = [];
  displayedColumns: string[] = ['title', 'url','visibility','competences', 'actions'];
  loading = true;

  dataSource : MatTableDataSource<Offre> = new MatTableDataSource<Offre>();

  ngOnInit(): void {
    this.fetchOffres();
  }

  uploadFile(data : any, t : boolean){

  }

  
  fetchOffres(){
    this._auth.authenticatedUser$.pipe(
      tap(user => {
        this.currentRole = user?.roles
      }),
      switchMap(user => this._offres.findByRecruteur(user?.id!))
    ).subscribe(res=>{
      this.loading = false;
      this.offres = res.data!;
      this.filteredOffres = res.data!;
      this.refreshMatTable(this.filteredOffres);
    })
  }

  refreshMatTable(data : Offre[]){
      this.dataSource = new MatTableDataSource<Offre>(data);
      this.dataSource.paginator = this.paginator;
  }

  showDetails(id : string){
    this.dialog.open(CvDetailsDialogComponent, { data : { id }, width : '500px' })
  }

  delete(id : string){
    const dialogRef = this.dialog.open(ConfirmDeleteDialogComponent, { data : id });
      dialogRef.afterClosed().subscribe((result) => {
        //handle delete here
        if(!result || !result.event) return;
        if(result.event.answer == false) return;
        this._offres.delete(id).subscribe(
          res=>{
            this.offres = this.offres.filter(c => c.id != id);
            this.filteredOffres = this.offres;
            this.refreshMatTable(this.filteredOffres);
          }
      )
      })
  }
  

  addOffre(obj : any){
      const dialogRef = this.dialog.open(AddCvDialogComponent, { data : obj, width : '700px' });
      dialogRef.afterClosed().subscribe((result) => {
        if(result && result.data){
          if(obj == null){
            this.offres = [result.data, ...this.offres];
            this.filteredOffres = this.offres;
          }
          if(obj != null){
            const index = this.offres.findIndex(e => e.id === obj.id)
            this.offres[index] = result.data;
            this.filteredOffres = [...this.offres];
          }
          this.refreshMatTable(this.filteredOffres);
        }
      });
    }

    addCompetence(cvId : string, obj : any){
      //if obj is null, mean a creating action not update
      const dialogRef = this.dialog.open(AddCcompetenceDialogComponent, { data : {cvId, obj}, width : '700px' });
      dialogRef.afterClosed().subscribe((result) => {
        if(result && result.data && result.cvId){
          if(obj == null){
            const index = this.offres.findIndex(c => c.id === result.cvId);
            this.offres[index].competences = [ ...this.offres[index].competences, result.data ];
            this.filteredOffres = this.offres;
          }
          if(obj != null){
            const index = this.offres.findIndex(e => e.id === result.cvId)
            if(index !== -1){
              const c_index = this.offres[index].competences.findIndex(c => c.id === result.data.id);
              if(c_index !== -1){
                this.offres[index].competences[c_index] = result.data
                this.offres = [...this.offres];
                this.filteredOffres = this.offres;
              }
            }
          }
          this.refreshMatTable(this.filteredOffres);
        }
      });
    }


}
