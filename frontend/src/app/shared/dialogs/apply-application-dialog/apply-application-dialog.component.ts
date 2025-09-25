import { Component, Inject, Optional } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MessageService } from 'src/app/core/services/message.service';
import { SharedModule } from '../../shared/shared.module';
import { CurriculumService } from 'src/app/core/services/curriculum.service';
import { AuthService } from 'src/app/core/services/auth.service';
import { switchMap, tap } from 'rxjs';
import { Curriculum } from 'src/app/core/models/carriculum.model';
import { ApplicationService } from 'src/app/core/services/application.service';
import { Offre } from 'src/app/core/models/offre.model';
import { OffreService } from 'src/app/core/services/offre.service';

@Component({
  selector: 'app-apply-application-dialog',
  standalone: true,
  imports: [
    SharedModule
  ],
  templateUrl: './apply-application-dialog.component.html',
  styleUrl: './apply-application-dialog.component.scss'
})
export class ApplyApplicationDialogComponent {

  constructor(
    private _cv : CurriculumService,
    private _fb : FormBuilder,
    private _message : MessageService,
    private _auth : AuthService,
    private _offer : OffreService,
    private _application : ApplicationService,
    public dialogRef: MatDialogRef<ApplyApplicationDialogComponent>,
    @Optional() @Inject(MAT_DIALOG_DATA) public data: any
  ){}

  form : FormGroup;
  selectedImagePreview : any;
  alignhide = true;
  file : File;
  showFileUploadError = false;
  selectedCv: Curriculum;
  cvs : Curriculum[] = [];
  currentUserId : string;
  offer : Offre;

  ngOnInit(): void {
    this._auth.authenticatedUser$.pipe(
      tap(user => {
        this.currentUserId = user!.id;
      })
    ).subscribe();
    this.fetchOffer();
    this.fetchUserCvs();
    this.form = this._fb.group({
      comment : [''],
    })
    if(this.data != null){
      this.form.patchValue({ 
        title : this.data.title,
      });
    }    
  }
  fetchUserCvs(){
    this._cv.findByUser(this.currentUserId).subscribe(
      res=>{
        this.cvs = res.data!;
      }
    );
  }
  fetchOffer(){
    this._offer.findById(this.data.offer.id).subscribe(
      res=>{
        this.offer = res.data!;
      }
    )
  }

  handleCvSelect(cv : Curriculum){
    this.selectedCv = cv;
  }

  submit(){
    if(!this.selectedCv) {
      this._message.showErrorMessage('Select a cv');
      return;
    }
    const payload = { comment : this.form.value.comment, cvId: this.selectedCv.id, offerId: this.offer.id, userId :  this.currentUserId };
    this._auth.authenticatedUser$.pipe(
      switchMap(user=>{
        return this._application.apply(payload)
      })
    ).subscribe(
        res => {
          this.dialogRef.close({ data : res.data })
          this._message.showSuccessMessage(res.message);
        }
      );         
  }
}
