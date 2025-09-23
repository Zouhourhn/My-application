import { Component, OnInit, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { EMPTY, switchMap, tap } from 'rxjs';
import { EmptyDataComponent } from 'src/app/components/empty-data/empty-data.component';
import { Reclam } from 'src/app/core/models/reclam.model';
import { ApplicationService } from 'src/app/core/services/application.service';
import { AuthService } from 'src/app/core/services/auth.service';
import { MessageService } from 'src/app/core/services/message.service';
import { ReclamService } from 'src/app/core/services/reclam.service';
import { AddReclamDialogComponent } from 'src/app/shared/dialogs/add-reclam-dialog/add-reclam-dialog.component';
import { ConfirmDeleteDialogComponent } from 'src/app/shared/dialogs/confirm-delete-dialog/confirm-delete-dialog.component';
import { ReclamDetailsDialogComponent } from 'src/app/shared/dialogs/reclam-details-dialog/reclam-details-dialog.component';
import { UpdateStatusReclamDialogComponent } from 'src/app/shared/dialogs/update-status-reclam-dialog/update-status-reclam-dialog.component';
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
  ){}

  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator = Object.create(null);

  showEditButton : boolean;
  currentRole : string | any;
  reclams : Reclam[] = [];
  filteredReclams : Reclam[] = [];
  displayedColumns: string[] = ['title', 'user','status','createdAt', 'type', 'actions'];
  loading = true;
  currentUserId : string;

  dataSource : MatTableDataSource<Reclam> = new MatTableDataSource<Reclam>();

  ngOnInit(): void {
    this.fetchReclams();
  }

  uploadFile(data : any, t : boolean){

  }

  updateStatus(reclam : Reclam){
    const dialogRef = this.dialog.open(UpdateStatusReclamDialogComponent, { data : reclam , width : '500px' });
    dialogRef.afterClosed().subscribe((result) => {
        if(result && result.data){
          const index = this.reclams.findIndex(e => e.id === reclam.id)
          this.reclams[index] = result.data;
          this.filteredReclams = [...this.reclams];
          this.refreshMatTable(this.filteredReclams);
        }
      }); 
  }

  
  fetchReclams(){
    this._auth.authenticatedUser$.pipe(
      tap(user => {
        this.currentRole = user?.roles[0];
        this.currentUserId = user!.id;
      }),
      switchMap(user => {
        if(this.currentRole == 'RECRUTEUR' || this.currentRole == 'USER' ){
          return this._reclams.findByUser(user?.id!)
        }
        if(this.currentRole == 'ADMIN'){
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
    this.dialog.open(ReclamDetailsDialogComponent, { data : { id }, width : '500px' })    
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
  addReclamation(obj : any){
      const dialogRef = this.dialog.open(AddReclamDialogComponent, { data : obj, width : '700px' });
      dialogRef.afterClosed().subscribe((result) => {
        if(result && result.data){
          if(obj == null){
            this.reclams = [result.data, ...this.reclams];
            this.filteredReclams = this.reclams;
          }
          if(obj != null){
            const index = this.reclams.findIndex(e => e.id === obj.id)
            this.reclams[index] = result.data;
            this.filteredReclams = [...this.reclams];
          }
          this.refreshMatTable(this.filteredReclams);
        }
      });
    }
}
