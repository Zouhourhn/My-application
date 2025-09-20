import { Component, OnInit, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { EMPTY, switchMap, tap } from 'rxjs';
import { EmptyDataComponent } from 'src/app/components/empty-data/empty-data.component';
import { Offre } from 'src/app/core/models/offre.model';
import { ApplicationService } from 'src/app/core/services/application.service';
import { AuthService } from 'src/app/core/services/auth.service';
import { MessageService } from 'src/app/core/services/message.service';
import { OffreService } from 'src/app/core/services/offre.service';
import { AddCcompetenceDialogComponent } from 'src/app/shared/dialogs/add-competence-dialog/add-competence-dialog.component';
import { AddOffreDialogComponent } from 'src/app/shared/dialogs/add-offre-dialog/add-offre-dialog.component';
import { ConfirmDeleteDialogComponent } from 'src/app/shared/dialogs/confirm-delete-dialog/confirm-delete-dialog.component';
import { OffreApplicationsDialogComponent } from 'src/app/shared/dialogs/offre-applications-dialog/offre-applications-dialog.component';
import { OffreDetailsDialogComponent } from 'src/app/shared/dialogs/offre-details-dialog/offre-details-dialog.component';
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
    private _message : MessageService,
    private _application : ApplicationService,
    private _router : Router
  ){}

  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator = Object.create(null);

  showEditButton : boolean;
  currentRole : string[] | any;
  offres : Offre[] = [];
  filteredOffres : Offre[] = [];
  displayedColumns: string[] = ['title', 'category','competences','recruteur', 'applications', 'actions'];
  loading = true;
  currentUserId : string;

  dataSource : MatTableDataSource<Offre> = new MatTableDataSource<Offre>();

  ngOnInit(): void {
    this.fetchOffres();
  }

  uploadFile(data : any, t : boolean){

  }

  
  fetchOffres(){
    this._auth.authenticatedUser$.pipe(
      tap(user => {
        this.currentRole = user?.roles;
        this.currentUserId = user!.id;
      }),
      switchMap(user => {
        if(this.currentRole.includes('RECRUTEUR')){
          return this._offres.findByRecruteur(user?.id!)
        }
        if(this.currentRole.includes('USER')){
          return this._offres.findAll()
        }
        if(this.currentRole.includes('ADMIN')){
          return this._offres.findAll()
        }
        return EMPTY;
      })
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
    this.dialog.open(OffreDetailsDialogComponent, { data : { id }, width : '500px' })    
  }

  delete(id : string){
    const dialogRef = this.dialog.open(ConfirmDeleteDialogComponent, { data : id });
      dialogRef.afterClosed().subscribe((result) => {
        //handle delete here
        if(!result || !result.event) return;
        if(result.event.answer == false) return;
        this._offres.delete(id).subscribe(
          res=>{
            this._message.showSuccessMessage(res.message);
            this.offres = this.offres.filter(c => c.id != id);
            this.filteredOffres = this.offres;
            this.refreshMatTable(this.filteredOffres);
          }
      )
      })
  }

  apply(offerId : string){
    this._application.apply(offerId, this.currentUserId).subscribe(
        res=>{
          this._message.showSuccessMessage(res.message);
          const index = this.offres.findIndex(o => o.id === offerId);
          this.offres[index].applications = [ ...this.offres[index].applications, res.data ]
          this.offres = [ ...this.offres ]
          this.filteredOffres = this.offres;
          this.refreshMatTable(this.filteredOffres)
        }
      )
  }

  cancel(offerId : string){
    this._application.cancel(this.currentUserId, offerId).subscribe(
        res=>{
          this._message.showSuccessMessage(res.message);
          const index = this.offres.findIndex(o => o.id === offerId);
          this.offres[index].applications = this.offres[index].applications.filter(a => a.id != res.data.id);
          this.offres = [ ...this.offres ]
          this.filteredOffres = this.offres;
          this.refreshMatTable(this.filteredOffres)
        }
      )
  }

  seeApplications(offreId : string){
    // const dialogRef = this.dialog.open(OffreApplicationsDialogComponent, { data : { id : offreId }, width : '700px' });
  this._router.navigate([this.currentRole[0].toLowerCase(), 'offres', offreId, 'applications'])
    // dialogRef.afterClosed().subscribe((result) => {
      //   if(result && result.data){
      //     if(obj == null){
      //       this.offres = [result.data, ...this.offres];
      //       this.filteredOffres = this.offres;
      //     }
      //     if(obj != null){
      //       const index = this.offres.findIndex(e => e.id === obj.id)
      //       this.offres[index] = result.data;
      //       this.filteredOffres = [...this.offres];
      //     }
      //     this.refreshMatTable(this.filteredOffres);
      //   }
      // });
  }


  canApply(offer : Offre){
    if(offer.applications.length  == 0) {
      return true;
    }else{
      const ids = offer.applications.map(a => a.user).map(u => u.id);
      if(ids.includes(this.currentUserId)){
        return false;
      }
      return true;
    }
  }
  

  addOffre(obj : any){
      const dialogRef = this.dialog.open(AddOffreDialogComponent, { data : obj, width : '700px' });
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
