import { Component, Inject, Optional } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MessageService } from 'src/app/core/services/message.service';
import { SharedModule } from '../../shared/shared.module';
import { AuthService } from 'src/app/core/services/auth.service';
import { switchMap } from 'rxjs';
import { CompetenceService } from 'src/app/core/services/competence.service';
import { ApplicationService } from 'src/app/core/services/application.service';
import { Application } from 'src/app/core/models/application.model';
import { EntretienService } from 'src/app/core/services/entretien.service';

@Component({
  selector: 'app-create-entretien-dialog',
  standalone: true,
  imports: [
    SharedModule
  ],
  templateUrl: './create-entretien-dialog.component.html',
  styleUrl: './create-entretien-dialog.component.scss'
})
export class CreateEntretienDialog {

  constructor(
    private _competence : CompetenceService,
    private _fb : FormBuilder,
    private _message : MessageService,
    private _auth : AuthService,
    private _application : ApplicationService,
    private _entretien : EntretienService,
    public dialogRef: MatDialogRef<CreateEntretienDialog>,
    @Optional() @Inject(MAT_DIALOG_DATA) public data: any
  ){}

  form : FormGroup;
  selectedImagePreview : any;
  userImage : any;
  alignhide = true;
  isUpdate : boolean;
  application : Application;
  loading = false;
  ngOnInit(): void {
    if(!this.data.entretien){
      this._application.findById(this.data.id).subscribe(
        res=>{
          this.application = res.data!;
        }
      )
    }
    this.form = this._fb.group({
      lieu : ['', Validators.required],
      date : ['', Validators.required],
      type: ['', Validators.required],
      comment : ['']
    })
    if(this.data.entretien != null){
      this.isUpdate = true;
      this._entretien.findById(this.data.id).subscribe(
        res=>{
          this.form.patchValue({ 
            lieu : res.data?.lieu,
            date : res.data?.date,
            type : res.data?.type,
            comment : res.data?.comment,
          });
        }
      )
    }    
  }

  get f(){
    return this.form.controls;
  }


  submit(){
    if(!this.form.valid) {
      this._message.showErrorMessage('Please provide all fields');
      return;
    }
    const payload = {
      ...this.form.value,
      applicationId : this.data.id
    }
    this._auth.authenticatedUser$.pipe(
      switchMap(user=>{
        if(this.data.entretien == null){
          return this._entretien.create(payload)
        }
        return this._entretien.udpate(this.data.id, payload)
      })
    ).subscribe(
        res => {
          this.dialogRef.close({ data : res.data })
          this._message.showSuccessMessage(res.message);
        }
      );     
    
  }

  handlePasswordHide(e : any){
    this.alignhide = !this.alignhide;
    e.preventDefault();
  }
}
