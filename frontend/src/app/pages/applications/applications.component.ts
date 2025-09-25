import { Component, OnInit, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { EMPTY, switchMap, tap } from 'rxjs';
import { EmptyDataComponent } from 'src/app/components/empty-data/empty-data.component';
import { Application } from 'src/app/core/models/application.model';
import { Entretien } from 'src/app/core/models/entretien.model';
import { ApplicationService } from 'src/app/core/services/application.service';
import { AuthService } from 'src/app/core/services/auth.service';
import { EntretienService } from 'src/app/core/services/entretien.service';
import { MessageService } from 'src/app/core/services/message.service';
import { ConfirmDeleteDialogComponent } from 'src/app/shared/dialogs/confirm-delete-dialog/confirm-delete-dialog.component';
import { CreateEntretienDialog } from 'src/app/shared/dialogs/create-entetien-dialog/create-entretien-dialog.component';
import { EntretienDetailsDialogComponent } from 'src/app/shared/dialogs/entretien-details-dialog/entretien-details-dialog.component';
import { OffreDetailsDialogComponent } from 'src/app/shared/dialogs/offre-details-dialog/offre-details-dialog.component';
import { SharedModule } from 'src/app/shared/shared/shared.module';
import { environment } from 'src/environments/environment';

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
    private _entretien : EntretienService,
    private _router : Router
  ){}

  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator = Object.create(null);

  showEditButton : boolean;
  currentRole : string | any;
  applications : Application[] = [];
  filteredApplications : Application[] = [];
  displayedColumns: string[] = ['offre', 'user','status','recruteur', 'actions'];
  loading = true;
  currentUserId : string;
  title = "Applications";
  associatedEntretien : Entretien;

  dataSource : MatTableDataSource<Application> = new MatTableDataSource<Application>();

  ngOnInit(): void {
    this.fetchApplications();
  }

  uploadFile(data : any, t : boolean){

  }

  
  fetchApplications(){
    this._auth.authenticatedUser$.pipe(
      tap(user => {
        this.currentRole = user?.roles[0];
        this.currentUserId = user!.id;
        if(this.currentRole == 'USER') this.title = 'My applications';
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

  seeCV(appl : Application){
    console.log(appl)
    const url = `${environment.apiUrl}/api/files/${appl.curriculum.file}`;
      window.open(url, '_blank');
  }

  approveApplication(id : string){
    const dialogRef = this.dialog.open(CreateEntretienDialog, { data : { id }, width : '700px' });
      dialogRef.afterClosed().subscribe((result) => {
        if(result && result.data){
            console.log(result.data)
            const index = this.applications.findIndex(a=>a.id == result.applicationId);
            this.applications[index] = result.data;
            this.applications = [...this.applications];
            this.filteredApplications = this.applications;
            this.refreshMatTable(this.filteredApplications);
        }
      })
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
                  this.applications[index] = res.data!;
                  this.applications = [...this.applications];
                  this.filteredApplications = this.applications;
                  this.refreshMatTable(this.filteredApplications);
              }
          )
          })
    }

  seeEntretienDetails(id : string){
    this._entretien.findByApplication(id).subscribe(
      res=>{
        this.associatedEntretien = res.data!;
      }
    )
    const dialogRef = this.dialog.open(EntretienDetailsDialogComponent, { data : { id }, width : '700px' });
  }
}
