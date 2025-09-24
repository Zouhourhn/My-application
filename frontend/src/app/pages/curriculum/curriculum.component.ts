import { Component, OnInit, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { switchMap, tap } from 'rxjs';
import { EmptyDataComponent } from 'src/app/components/empty-data/empty-data.component';
import { Curriculum } from 'src/app/core/models/carriculum.model';
import { AuthService } from 'src/app/core/services/auth.service';
import { CompetenceService } from 'src/app/core/services/competence.service';
import { CurriculumService } from 'src/app/core/services/curriculum.service';
import { FilesService } from 'src/app/core/services/files.service';
import { AddCcompetenceDialogComponent } from 'src/app/shared/dialogs/add-competence-dialog/add-competence-dialog.component';
import { AddCvDialogComponent } from 'src/app/shared/dialogs/add-cv-dialog/add-cv-dialog.component';
import { ConfirmDeleteDialogComponent } from 'src/app/shared/dialogs/confirm-delete-dialog/confirm-delete-dialog.component';
import { CvDetailsDialogComponent } from 'src/app/shared/dialogs/cv-details-dialog/cv-details-dialog.component';
import { DocumentPreviewDialog } from 'src/app/shared/dialogs/document-preview-dialog/document-preview-dialog.component';
import { SharedModule } from 'src/app/shared/shared/shared.module';
import { environment } from 'src/environments/environment';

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
    private _competences : CompetenceService,
    private sanitizer: DomSanitizer,
    private _files : FilesService,
    public dialog: MatDialog,
  ){}

  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator = Object.create(null);

  showEditButton : boolean;
  currentRole : string[] | any;
  cvs : Curriculum[] = [];
  filteredCvs : Curriculum[] = [];
  displayedColumns: string[] = ['title','visibility','competences', 'actions'];
  loading = true;
  filesUrl = environment.filesUrl;

  dataSource : MatTableDataSource<Curriculum> = new MatTableDataSource<Curriculum>();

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
      this.cvs = res.data!;
      this.filteredCvs = res.data!;
      this.refreshMatTable(this.filteredCvs);
    })
  }

  refreshMatTable(data : Curriculum[]){
      this.dataSource = new MatTableDataSource<Curriculum>(data);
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
        this._curriculum.delete(id).subscribe(
          res=>{
            this.cvs = this.cvs.filter(c => c.id != id);
            this.filteredCvs = this.cvs;
            this.refreshMatTable(this.filteredCvs);
          }
      )
      })
  }
  

  addCV(obj : any){
      const dialogRef = this.dialog.open(AddCvDialogComponent, { data : obj, width : '700px' });
      dialogRef.afterClosed().subscribe((result) => {
        if(result && result.data){
          if(obj == null){
            this.cvs = [result.data, ...this.cvs];
            this.filteredCvs = this.cvs;
          }
          if(obj != null){
            const index = this.cvs.findIndex(e => e.id === obj.id)
            this.cvs[index] = result.data;
            this.filteredCvs = [...this.cvs];
          }
          this.refreshMatTable(this.filteredCvs);
        }
      });
    }

    addCompetence(cvId : string, obj : any){
      //if obj is null, mean a creating action not update
      const dialogRef = this.dialog.open(AddCcompetenceDialogComponent, { data : {cvId, obj}, width : '700px' });
      dialogRef.afterClosed().subscribe((result) => {
        if(result && result.data && result.cvId){
          if(obj == null){
            const index = this.cvs.findIndex(c => c.id === result.cvId);
            this.cvs[index].competences = [ ...this.cvs[index].competences, result.data ];
            this.filteredCvs = this.cvs;
          }
          if(obj != null){
            const index = this.cvs.findIndex(e => e.id === result.cvId)
            if(index !== -1){
              const c_index = this.cvs[index].competences.findIndex(c => c.id === result.data.id);
              if(c_index !== -1){
                this.cvs[index].competences[c_index] = result.data
                this.cvs = [...this.cvs];
                this.filteredCvs = this.cvs;
              }
            }
          }
          this.refreshMatTable(this.filteredCvs);
        }
      });
    }

    getSafeUrl(url: string): SafeResourceUrl {
        return this.sanitizer.bypassSecurityTrustResourceUrl(url);
      }

    download(cv : Curriculum){
        this._files.downloadFile(cv.file);
    }

    openPreview(cv : Curriculum){
      const url = `${environment.apiUrl}/api/files/${cv.file}`;
      window.open(url, '_blank');
    }
}
