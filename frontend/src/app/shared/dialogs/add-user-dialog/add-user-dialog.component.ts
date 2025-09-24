import { Component, Inject, Optional } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MessageService } from 'src/app/core/services/message.service';
import { SharedModule } from '../../shared/shared.module';
import { environment } from 'src/environments/environment.development';
import { UserService } from 'src/app/core/services/users.service';

@Component({
  selector: 'app-add-user-dialog',
  standalone: true,
  imports: [
    SharedModule
  ],
  templateUrl: './add-user-dialog.component.html',
  styleUrl: './add-user-dialog.component.scss'
})
export class AddUserDialogComponent {

  constructor(
    private _user : UserService,
    private _fb : FormBuilder,
    private _message : MessageService,
    public dialogRef: MatDialogRef<AddUserDialogComponent>,
    @Optional() @Inject(MAT_DIALOG_DATA) public data: any
  ){}

  form : FormGroup;
  selectedImagePreview : any;
  userImage : any;
  alignhide = true;

  ngOnInit(): void {

    this.form = this._fb.group({
      firstName : ['', Validators.required],
      lastName : ['', Validators.required],
      email : ['', Validators.required],
      phone : ['', Validators.required],
      password : ['', this.data.action == 'Add' ?[Validators.required, Validators.minLength(6)] : null],
      confirmPassword : ['', this.data.action == 'Add' ? [Validators.required, Validators.minLength(6)] : null],
      roles : ['', [Validators.required, Validators.minLength(1)]],
      address : [''],
      presentation : [''],
      grade : [''],
      company : [''],
    })
    if(this.data.action == 'update'){
      // this.selectedImagePreview = `${environment.userImagesUrl}/${this.data.image}`;
      this._user.findById(this.data.id).subscribe(
        res=>{
        this.form.patchValue({ 
          firstName : res.data!.firstName,
          lastName : res.data!.lastName,
          phone : this.data.phone, 
          address : this.data.address,
          presentation : res.data!.presentation,
          roles : res.data!.roles,
          grade : res.data!.grade,
          company : res.data!.company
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
    if(this.userImage){
      this._message.showErrorMessage("Image is required");
    }
    let payload : any = {
      firstName : this.form.value.firstName,
      lastName : this.form.value.lastName,
      phone : this.form.value.phone,
      address : this.form.value.address,
      presentation : this.form.value.presentation,
      company : this.form.value.company,
      grade : this.form.value.grade
    }
    if(this.data.action === 'Add'){
      payload = { 
        ...payload,
        password : this.form.value.password,
        email : this.form.value.email
      }
      const formData = new FormData;
      formData.append('image', this.userImage);
      formData.append("user", JSON.stringify(payload));
      this._user.addUser(this.form.value).subscribe(
        res => {
          this.dialogRef.close({ data : res.data, action :'add' })
          this._message.showSuccessMessage(res.message);
        }
      )
    }else{
      const formData = new FormData;
      formData.append('image', this.userImage);
      formData.append("user", JSON.stringify(payload));
      this._user.updateUser(this.data._id, formData).subscribe(
        res => {
          this.dialogRef.close({ data : res.data, action :'update' })
          this._message.showSuccessMessage(res.message);
        }
      )
    }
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
