import { Component, Inject, Optional } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MessageService } from 'src/app/core/services/message.service';
import { SharedModule } from '../../shared/shared.module';
import { environment } from 'src/environments/environment.development';
import { UserService } from 'src/app/core/services/users.service';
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
  userImage : any;
  alignhide = true;

  ngOnInit(): void {

    this.form = this._fb.group({
      url : ['', Validators.required],
      title : ['', Validators.required],
      visibility : [''],
    })
    if(this.data != null){
      this.form.patchValue({ 
        url : this.data.url,
        title : this.data.title,
        visibility : this.data.visibility,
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
        if(this.data == null){
          return this._cv.create({...this.form.value, userId : user?.id })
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

  handlePasswordHide(e : any){
    this.alignhide = !this.alignhide;
    e.preventDefault();
  }

  selectFile(event: any): void {
    event.preventDefault();
    const input = event.target as HTMLInputElement;
    if (!input.files || input.files.length === 0) {
      return;
    }
    const mimeType = event.target.files[0].type;
    if (mimeType.match(/image\/*/) == null) {
      //support only images
      return;
    }
    this.userImage = input.files[0];
    //preview image
    const reader = new FileReader();
    reader.readAsDataURL(event.target.files[0]);
    reader.onload = (_event) => {
      this.selectedImagePreview = reader.result;
    };
  } 
}
