import { Component, OnInit, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { EMPTY, switchMap, tap } from 'rxjs';
import { EmptyDataComponent } from 'src/app/components/empty-data/empty-data.component';
import { Application } from 'src/app/core/models/application.model';
import { Offre } from 'src/app/core/models/offre.model';
import { ApplicationService } from 'src/app/core/services/application.service';
import { AuthService } from 'src/app/core/services/auth.service';
import { MessageService } from 'src/app/core/services/message.service';
import { OffreService } from 'src/app/core/services/offre.service';
import { AddCcompetenceDialogComponent } from 'src/app/shared/dialogs/add-competence-dialog/add-competence-dialog.component';
import { AddOffreDialogComponent } from 'src/app/shared/dialogs/add-offre-dialog/add-offre-dialog.component';
import { ConfirmDeleteDialogComponent } from 'src/app/shared/dialogs/confirm-delete-dialog/confirm-delete-dialog.component';
import { CreateEntretienDialog } from 'src/app/shared/dialogs/create-entetien-dialog/create-entretien-dialog.component';
import { OffreApplicationsDialogComponent } from 'src/app/shared/dialogs/offre-applications-dialog/offre-applications-dialog.component';
import { OffreDetailsDialogComponent } from 'src/app/shared/dialogs/offre-details-dialog/offre-details-dialog.component';
import { SharedModule } from 'src/app/shared/shared/shared.module';

@Component({
  selector: 'app-applications',
  standalone: true,
  imports: [
    SharedModule,
    EmptyDataComponent
  ],
  templateUrl: './applications.component.html',
  styleUrl: './applications.component.scss'
})
export class ApplicationsComponent implements OnInit{

  constructor(
    private _auth : AuthService,
    private _application : ApplicationService,
    public dialog: MatDialog,
    private _message : MessageService,
    private _router : Router
  ){}

  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator = Object.create(null);

  showEditButton : boolean;
  currentRole : string[] | any;
  applications : Application[] = [];
  filteredApplications : Application[] = [];
  displayedColumns: string[] = ['user', 'date','status','recruteur', 'actions'];
  loading = true;
  currentUserId : string;
  title = "Applications";

  dataSource : MatTableDataSource<Application> = new MatTableDataSource<Application>();

  ngOnInit(): void {
    this.fetchApplications();
  }

  uploadFile(data : any, t : boolean){

  }

  
  fetchApplications(){
    this._auth.authenticatedUser$.pipe(
      tap(user => {
        this.currentRole = user?.roles;
        this.currentUserId = user!.id;
        if(this.currentRole == 'USER') this.title = 'My Applications';
      }),
      switchMap(user => {
        if(this.currentRole.includes('RECRUTEUR')){
          return this._application.findByRecruteur(user?.id!)
        }
        if(this.currentRole.includes('USER')){
          return this._application.findByUser(this.currentUserId)
        }
        if(this.currentRole.includes('ADMIN')){
          return this._application.findAll()
        }
        return EMPTY;
      })
    ).subscribe(res=>{
      this.loading = false;
      this.applications = res.data!;
      this.filteredApplications = res.data!;
      this.refreshMatTable(this.filteredApplications);
    })
  }

  goToChat(application : Application){
    this._router.navigate(['chat'], {
      queryParams: { user: application.user.id } 
    })
  }

  refreshMatTable(data : Application[]){
      this.dataSource = new MatTableDataSource<Application>(data);
      this.dataSource.paginator = this.paginator;
  }

  showDetails(application : Application){
    this.dialog.open(OffreDetailsDialogComponent, { data : { id : application.offre.id }, width : '500px' })
  }

  delete(id : string){
    // const dialogRef = this.dialog.open(ConfirmDeleteDialogComponent, { data : id });
    //   dialogRef.afterClosed().subscribe((result) => {
    //     //handle delete here
    //     if(!result || !result.event) return;
    //     if(result.event.answer == false) return;
    //     this._offres.delete(id).subscribe(
    //       res=>{
    //         this._message.showSuccessMessage(res.message);
    //         this.offres = this.offres.filter(c => c.id != id);
    //         this.filteredOffres = this.offres;
    //         this.refreshMatTable(this.filteredOffres);
    //       }
    //   )
    //   })
  }

  approveApplication(id : string){
    const dialogRef = this.dialog.open(CreateEntretienDialog, { data : { id }, width : '700px' });
      dialogRef.afterClosed().subscribe((result) => {
        //   if(!result || !result.event) return;
        //   if(result.event.answer == false) return;
        //   this._offres.delete(id).subscribe(
        //     res=>{
        //       this._message.showSuccessMessage(res.message);
        //       this.offres = this.offres.filter(c => c.id != id);
        //       this.filteredOffres = this.offres;
        //       this.refreshMatTable(this.filteredOffres);
        //     }
        // )
      })
  }
  declineApplication(id : string){

  }

  canApply(offer : Offre){
    // if(offer.applications.length  == 0) {
    //   return true;
    // }else{
    //   const ids = offer.applications.map(a => a.user).map(u => u.id);
    //   if(ids.includes(this.currentUserId)){
    //     return false;
    //   }
    //   return true;
    // }
  }
  

  addOffre(obj : any){
      // const dialogRef = this.dialog.open(AddOffreDialogComponent, { data : obj, width : '700px' });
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

    addCompetence(cvId : string, obj : any){
      //if obj is null, mean a creating action not update
      // const dialogRef = this.dialog.open(AddCcompetenceDialogComponent, { data : {cvId, obj}, width : '700px' });
      // dialogRef.afterClosed().subscribe((result) => {
      //   if(result && result.data && result.cvId){
      //     if(obj == null){
      //       const index = this.offres.findIndex(c => c.id === result.cvId);
      //       this.offres[index].competences = [ ...this.offres[index].competences, result.data ];
      //       this.filteredOffres = this.offres;
      //     }
      //     if(obj != null){
      //       const index = this.offres.findIndex(e => e.id === result.cvId)
      //       if(index !== -1){
      //         const c_index = this.offres[index].competences.findIndex(c => c.id === result.data.id);
      //         if(c_index !== -1){
      //           this.offres[index].competences[c_index] = result.data
      //           this.offres = [...this.offres];
      //           this.filteredOffres = this.offres;
      //         }
      //       }
      //     }
      //     this.refreshMatTable(this.filteredOffres);
      //   }
      // });
    }


}
