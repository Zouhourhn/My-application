import { Component, Inject, Optional } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MessageService } from 'src/app/core/services/message.service';
import { SharedModule } from '../../shared/shared.module';
import { AuthService } from 'src/app/core/services/auth.service';
import { switchMap } from 'rxjs';
import { CompetenceService } from 'src/app/core/services/competence.service';

@Component({
  selector: 'app-add-competence-dialog',
  standalone: true,
  imports: [
    SharedModule
  ],
  templateUrl: './add-competence-dialog.component.html',
  styleUrl: './add-competence-dialog.component.scss'
})
export class AddCcompetenceDialogComponent {

  constructor(
    private _competence : CompetenceService,
    private _fb : FormBuilder,
    private _message : MessageService,
    private _auth : AuthService,
    public dialogRef: MatDialogRef<AddCcompetenceDialogComponent>,
    @Optional() @Inject(MAT_DIALOG_DATA) public data: any
  ){}

  form : FormGroup;
  selectedImagePreview : any;
  userImage : any;
  alignhide = true;
  ngOnInit(): void {
    console.log("in dialog ", this.data)
    this.form = this._fb.group({
      title : ['', Validators.required],
    })
    if(this.data != null){
      this.form.patchValue({ 
        title : this.data.title,
      });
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
    this._auth.authenticatedUser$.pipe(
      switchMap(user=>{
        if(this.data.obj == null){
          return this._competence.create(this.form.value['title'], this.data.cvId)
        }
        return this._competence.udpate(this.data.obj.id, this.form.value)
      })
    ).subscribe(
        res => {
          console.log("after creating competence", res.data)
          this.dialogRef.close({ data : res.data, cvId : this.data.cvId })
          this._message.showSuccessMessage(res.message);
        }
      );     
    
  }

  handlePasswordHide(e : any){
    this.alignhide = !this.alignhide;
    e.preventDefault();
  }
}
