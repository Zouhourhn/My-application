import { Component, OnInit, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { EMPTY, switchMap, tap } from 'rxjs';
import { EmptyDataComponent } from 'src/app/components/empty-data/empty-data.component';
import { Offre } from 'src/app/core/models/offre.model';
import { Reclam } from 'src/app/core/models/reclam.model';
import { ApplicationService } from 'src/app/core/services/application.service';
import { AuthService } from 'src/app/core/services/auth.service';
import { MessageService } from 'src/app/core/services/message.service';
import { ReclamService } from 'src/app/core/services/reclam.service';
import { AddOffreDialogComponent } from 'src/app/shared/dialogs/add-offre-dialog/add-offre-dialog.component';
import { AddReclamDialogComponent } from 'src/app/shared/dialogs/add-reclam-dialog/add-reclam-dialog.component';
import { ConfirmDeleteDialogComponent } from 'src/app/shared/dialogs/confirm-delete-dialog/confirm-delete-dialog.component';
import { SharedModule } from 'src/app/shared/shared/shared.module';

@Component({
  selector: 'app-reclams',
  standalone: true,
  imports: [
    SharedModule,
    EmptyDataComponent
  ],
  templateUrl: './reclams.component.html',
  styleUrl: './reclams.component.scss'
})
export class ReclamsComponent implements OnInit{

  constructor(
    private _auth : AuthService,
    private _reclams : ReclamService,
    public dialog: MatDialog,
    private _message : MessageService,
    private _application : ApplicationService,
    private _router : Router
  ){}

  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator = Object.create(null);

  showEditButton : boolean;
  currentRole : string[] | any;
  reclams : Reclam[] = [];
  filteredReclams : Reclam[] = [];
  displayedColumns: string[] = ['content', 'user','status','createdAt', 'type', 'actions'];
  loading = true;
  currentUserId : string;

  dataSource : MatTableDataSource<Reclam> = new MatTableDataSource<Reclam>();

  ngOnInit(): void {
    this.fetchReclams();
  }

  uploadFile(data : any, t : boolean){

  }

  
  fetchReclams(){
    this._auth.authenticatedUser$.pipe(
      tap(user => {
        this.currentRole = user?.roles;
        this.currentUserId = user!.id;
      }),
      switchMap(user => {
        if(this.currentRole.includes('RECRUTEUR') || this.currentRole.includes('USER') ){
          return this._reclams.findByUser(user?.id!)
        }
        if(this.currentRole.includes('ADMIN')){
          return this._reclams.findAll()
        }
        return EMPTY;
      })
    ).subscribe(res=>{
      this.loading = false;
      this.reclams = res.data!;
      this.filteredReclams = res.data!;
      this.refreshMatTable(this.filteredReclams);
    })
  }

  refreshMatTable(data : Reclam[]){
      this.dataSource = new MatTableDataSource<Reclam>(data);
      this.dataSource.paginator = this.paginator;
  }

  showDetails(id : string){
    this.dialog.open(AddReclamDialogComponent, { data : { id }, width : '500px' })    
  }

  delete(id : string){
    const dialogRef = this.dialog.open(ConfirmDeleteDialogComponent, { data : id });
      dialogRef.afterClosed().subscribe((result) => {
        //handle delete here
        if(!result || !result.event) return;
        if(result.event.answer == false) return;
        this._reclams.delete(id).subscribe(
          res=>{
            this._message.showSuccessMessage(res.message);
            this.reclams = this.reclams.filter(c => c.id != id);
            this.filteredReclams = this.reclams;
            this.refreshMatTable(this.filteredReclams);
          }
      )
      })
  }

  apply(reclamId : string){
    this._application.apply(reclamId, this.currentUserId).subscribe(
        res=>{
          this._message.showSuccessMessage(res.message);
          const index = this.reclams.findIndex(o => o.id === reclamId);
          // this.reclams = [ ...this.offres ]
          // this.filteredOffres = this.reclams;
          // this.refreshMatTable(this.filteredOffres)
        }
      )
  }

  // cancel(offerId : string){
  //   this._application.cancel(this.currentUserId, offerId).subscribe(
  //       res=>{
  //         this._message.showSuccessMessage(res.message);
  //         const index = this.offres.findIndex(o => o.id === offerId);
  //         this.offres[index].applications = this.offres[index].applications.filter(a => a.id != res.data.id);
  //         this.offres = [ ...this.offres ]
  //         this.filteredOffres = this.offres;
  //         this.refreshMatTable(this.filteredOffres)
  //       }
  //     )
  // }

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
  

  addReclamation(obj : any){
      const dialogRef = this.dialog.open(AddReclamDialogComponent, { data : obj, width : '700px' });
      dialogRef.afterClosed().subscribe((result) => {
        // if(result && result.data){
        //   if(obj == null){
        //     this.offres = [result.data, ...this.offres];
        //     this.filteredOffres = this.offres;
        //   }
        //   if(obj != null){
        //     const index = this.offres.findIndex(e => e.id === obj.id)
        //     this.offres[index] = result.data;
        //     this.filteredOffres = [...this.offres];
        //   }
        //   this.refreshMatTable(this.filteredOffres);
        // }
      });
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
