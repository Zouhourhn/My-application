import { Component, OnInit, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { EMPTY, map, switchMap, tap } from 'rxjs';
import { EmptyDataComponent } from 'src/app/components/empty-data/empty-data.component';
import { Entretien } from 'src/app/core/models/entretien.model';
import { AuthService } from 'src/app/core/services/auth.service';
import { EntretienService } from 'src/app/core/services/entretien.service';
import { MessageService } from 'src/app/core/services/message.service';
import { ConfirmDeleteDialogComponent } from 'src/app/shared/dialogs/confirm-delete-dialog/confirm-delete-dialog.component';
import { CreateEntretienDialog } from 'src/app/shared/dialogs/create-entetien-dialog/create-entretien-dialog.component';
import { SharedModule } from 'src/app/shared/shared/shared.module';

@Component({
  selector: 'app-entretiens',
  standalone: true,
  imports: [
    SharedModule,
    EmptyDataComponent
  ],
  templateUrl: './entretiens.component.html',
  styleUrl: './entretiens.component.scss'
})
export class EntretiensComponent implements OnInit {

  constructor(
      private _auth : AuthService,
      private _entretien : EntretienService,
      public dialog: MatDialog,
      private _message : MessageService
    ){}
  
    @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator = Object.create(null);
  
    showEditButton : boolean;
    currentRole : string[] | any;
    currentUserId : string;
    entretiens : Entretien[] = [];
    filteredEntretiens : Entretien[] = [];
    displayedColumns: string[] = ['offre', 'user',  'date','comment','lieu', 'actions'];
    loading = true;
    title = "Entretiens";
  
    dataSource : MatTableDataSource<Entretien> = new MatTableDataSource<Entretien>();
  
    ngOnInit(): void {
      this.fetchEntretiens();
    }


    fetchEntretiens(){
      this._auth.authenticatedUser$.pipe(
        map(user=>{
          this.currentRole = user?.roles[0];
          this.currentUserId = user!.id;
          if(this.currentRole != 'ADMIN'){
            this.title = "My entretiens";
          }
          return user?.id;
        }),
        switchMap(id => {
          if(this.currentRole == 'RECRUTEUR') return this._entretien.findByRecruteur(id!)
          if(this.currentRole == 'USER') return this._entretien.findByUser(id!)
          if(this.currentRole == 'ADMIN') return this._entretien.findAll();
            return EMPTY;
        })
      ).subscribe(
        res=>{
          this.loading = false;
          this.entretiens = res.data!;
          this.filteredEntretiens = this.entretiens;
          this.refreshMatTable(this.entretiens);
        }
      )
    }

    refreshMatTable(data : Entretien[]){
          this.dataSource = new MatTableDataSource<Entretien>(data);
          this.dataSource.paginator = this.paginator;
      }

      delete(id : string){
    const dialogRef = this.dialog.open(ConfirmDeleteDialogComponent, { data : id });
      dialogRef.afterClosed().subscribe((result) => {
        //handle delete here
        if(!result || !result.event) return;
        if(result.event.answer == false) return;
        this._entretien.delete(id).subscribe(
          res=>{
            this._message.showSuccessMessage(res.message);
            this.entretiens = this.entretiens.filter(c => c.id != id);
            this.filteredEntretiens = this.entretiens;
            this.refreshMatTable(this.filteredEntretiens);
          }
      )
    })
  }

    update(id : string, entretien : Entretien){
            const dialogRef = this.dialog.open(CreateEntretienDialog, { data : { id, entretien }, width : '700px' });
            dialogRef.afterClosed().subscribe((result) => {
              if(result && result.data){
                console.log(result)
                if(entretien == null){
                  this.entretiens = [result.data, ...this.entretiens];
                  this.filteredEntretiens = this.entretiens;
                }
                if(entretien != null){
                  const index = this.entretiens.findIndex(e => e.id === entretien.id)
                  this.entretiens[index] = result.data;
                  this.filteredEntretiens = [...this.entretiens];
                }
                this.refreshMatTable(this.filteredEntretiens);
              }
            });
          }
      

}
