import { Component, OnInit, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { ActivatedRoute } from '@angular/router';
import { EMPTY, map, switchMap, tap } from 'rxjs';
import { EmptyDataComponent } from 'src/app/components/empty-data/empty-data.component';
import { Application } from 'src/app/core/models/application.model';
import { Offre } from 'src/app/core/models/offre.model';
import { ApplicationService } from 'src/app/core/services/application.service';
import { AuthService } from 'src/app/core/services/auth.service';
import { MessageService } from 'src/app/core/services/message.service';
import { OffreApplicationsDialogComponent } from 'src/app/shared/dialogs/offre-applications-dialog/offre-applications-dialog.component';
import { SharedModule } from 'src/app/shared/shared/shared.module';
import { CvDetailsDialogComponent } from 'src/app/shared/dialogs/cv-details-dialog/cv-details-dialog.component';
import { CreateEntretienDialog } from 'src/app/shared/dialogs/create-entetien-dialog/create-entretien-dialog.component';
import { OffreDetailsDialogComponent } from 'src/app/shared/dialogs/offre-details-dialog/offre-details-dialog.component';
import { ConfirmDeleteDialogComponent } from 'src/app/shared/dialogs/confirm-delete-dialog/confirm-delete-dialog.component';

@Component({
  selector: 'app-offer-applications',
  standalone: true,
  imports: [
    SharedModule,
    EmptyDataComponent
  ],
  templateUrl: './offer-applications.component.html',
  styleUrl: './offer-applications.component.scss'
})
export class OfferApplicationsComponent implements OnInit{

  constructor(
    private _auth : AuthService,
    private _application : ApplicationService,
    public dialog: MatDialog,
    private _message : MessageService,
    private _route : ActivatedRoute
  ){}

  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator = Object.create(null);

  showEditButton : boolean;
  currentRole : string[] | any;
  applications : Application[] = [];
  filteredApplications : Application[] = [];
  displayedColumns: string[] = ['user', 'date','status','recruteur', 'actions'];
  loading = true;
  currentUserId : string;

  dataSource : MatTableDataSource<Application> = new MatTableDataSource<Application>();

  ngOnInit(): void {
    this._auth.authenticatedUser$.pipe(
      tap(user =>{
        this.currentRole = user?.roles[0]
      })
    ).subscribe();
    this.fetchApplications();
  }

  uploadFile(data : any, t : boolean){

  }

  showDetails(application : Application){
    this.dialog.open(OffreDetailsDialogComponent, { data : { id : application.offre.id }, width : '500px' })
  }
  

  
  fetchApplications(){
    this._route.params.pipe(
      map(params => params['id']),
      switchMap(id => this._application.findByOffer(id)))
    .subscribe(res=>{
      this.loading = false;
      this.applications = res.data!;
      this.filteredApplications = res.data!;
      this.refreshMatTable(this.filteredApplications);
    })
  }

  acceptApplication(id : string){
    const dialogRef = this.dialog.open(CreateEntretienDialog, { data : { id }, width : '700px' });
      dialogRef.afterClosed().subscribe((result) => {
        if(result && result.data){
          // if(obj == null){
          //   this.offres = [result.data, ...this.offres];
          //   this.filteredOffres = this.offres;
          // }
          const index = this.applications.findIndex(a=>a.id == result.applicationId);
          this.applications[index] = result.data;
          this.applications = [...this.applications];
          this.filteredApplications = this.applications;
          this.refreshMatTable(this.filteredApplications);
          // if(obj != null){
          //   const index = this.offres.findIndex(e => e.id === obj.id)
          //   this.offres[index] = result.data;
          //   this.filteredOffres = [...this.offres];
          // }
        }
      });    
  }
  declineApplication(id : string){
  const dialogRef = this.dialog.open(ConfirmDeleteDialogComponent, { data : id });
        dialogRef.afterClosed().subscribe((result) => {
          //handle delete here
          if(!result || !result.event) return;
          if(result.event.answer == false) return;
          this._application.decline(id).subscribe(
            res=>{
                const index = this.applications.findIndex(a=>a.id == res.data!.id);
                this.applications[index] = result.data;
                this.applications = [...this.applications];
                this.filteredApplications = this.applications;
                this.refreshMatTable(this.filteredApplications);
            }
        )
        })
  }

  refreshMatTable(data : Application[]){
      this.dataSource = new MatTableDataSource<Application>(data);
      this.dataSource.paginator = this.paginator;
  }

  showUserDetails(id : string){
    this.dialog.open(CvDetailsDialogComponent, { data : { id }, width : '500px' })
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

  apply(offerId : string){
    // this._application.apply(offerId, this.currentUserId).subscribe(
    //     res=>{
    //       this._message.showSuccessMessage(res.message);
    //       const index = this.offres.findIndex(o => o.id === offerId);
    //       this.offres[index].applications = [ ...this.offres[index].applications, res.data ]
    //       this.offres = [ ...this.offres ]
    //       this.filteredOffres = this.offres;
    //       this.refreshMatTable(this.filteredOffres)
    //     }
    //   )
  }

  cancel(offerId : string){
    // this._application.cancel(offerId, this.currentUserId).subscribe(
    //     res=>{
    //       this._message.showSuccessMessage(res.message);
    //       const index = this.offres.findIndex(o => o.id === offerId);
    //       this.offres[index].applications = this.offres[index].applications.filter(a => a.id != res.data.id);
    //       this.offres = [ ...this.offres ]
    //       this.filteredOffres = this.offres;
    //       this.refreshMatTable(this.filteredOffres)
    //     }
    //   )
  }

  seeApplications(offreId : string){
    const dialogRef = this.dialog.open(OffreApplicationsDialogComponent, { data : { id : offreId }, width : '700px' });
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
