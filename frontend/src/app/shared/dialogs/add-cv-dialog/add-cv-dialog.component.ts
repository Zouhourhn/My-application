import { Component, Inject, Optional } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MessageService } from 'src/app/core/services/message.service';
import { SharedModule } from '../../shared/shared.module';
import { CurriculumService } from 'src/app/core/services/curriculum.service';
import { AuthService } from 'src/app/core/services/auth.service';
import { switchMap } from 'rxjs';

@Component({
  selector: 'app-add-cv-dialog',
  standalone: true,
  imports: [
    SharedModule
  ],
  templateUrl: './add-cv-dialog.component.html',
  styleUrl: './add-cv-dialog.component.scss'
})
export class AddCvDialogComponent {

  constructor(
    private _cv : CurriculumService,
    private _fb : FormBuilder,
    private _message : MessageService,
    private _auth : AuthService,
    public dialogRef: MatDialogRef<AddCvDialogComponent>,
    @Optional() @Inject(MAT_DIALOG_DATA) public data: any
  ){}

  form : FormGroup;
  selectedImagePreview : any;
  alignhide = true;
  file : File;
  showFileUploadError = false;

  ngOnInit(): void {

    this.form = this._fb.group({
      title : ['', Validators.required],
      visibility : [''],
    })
    if(this.data != null){
      this.form.patchValue({ 
        title : this.data.title,
        visibility : this.data.visibility,
      });
    }    
  }

  onFileSelected(event: any) {
    if(event.target.files.length != 0){
      if (event.target.files[0].type !== 'application/pdf') {
        //support only pdf
        this.showFileUploadError = true;
        return;
      }
      this.showFileUploadError = false;
      this.file = event.target.files[0];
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
        if(this.data == null){
          const formData = new FormData();
          formData.append("file", this.file);
          formData.append("cv", JSON.stringify({ ...this.form.value, userId : user!.id}));
          return this._cv.create(formData)
        }
        return this._cv.udpate(this.data.id, {...this.form.value, userId : user?.id })
      })
    ).subscribe(
        res => {
          this.dialogRef.close({ data : res.data })
          this._message.showSuccessMessage(res.message);
        }
      );         
  }
}
