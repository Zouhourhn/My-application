import { Component, Inject, Optional } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MessageService } from 'src/app/core/services/message.service';
import { SharedModule } from '../../shared/shared.module';
import { CurriculumService } from 'src/app/core/services/curriculum.service';
import { AuthService } from 'src/app/core/services/auth.service';
import { switchMap, tap } from 'rxjs';
import { CategoryService } from 'src/app/core/services/category.service';
import { Category } from 'src/app/core/models/category.model';
import { OffreService } from 'src/app/core/services/offre.service';
import { ReclamService } from 'src/app/core/services/reclam.service';

@Component({
  selector: 'app-add-reclam-dialog',
  standalone: true,
  imports: [
    SharedModule
  ],
  templateUrl: './add-reclam-dialog.component.html',
  styleUrl: './add-reclam-dialog.component.scss'
})
export class AddReclamDialogComponent {

  constructor(
    private _cv : CurriculumService,
    private _fb : FormBuilder,
    private _message : MessageService,
    private _auth : AuthService,
    private _category : CategoryService,
    private _reclam: ReclamService,
    public dialogRef: MatDialogRef<AddReclamDialogComponent>,
    @Optional() @Inject(MAT_DIALOG_DATA) public data: any
  ){}

  form : FormGroup;
  selectedImagePreview : any;
  userImage : any;
  alignhide = true;
  categories : Category[] = [];
  competences : string[] = ['JAVA', 'SPRING', 'SQL'];
  currentUserId : string;
  currentRole : string;

  ngOnInit(): void {
    this._auth.authenticatedUser$.pipe(
      tap(user=>{
        this.currentUserId = user!.id;
        this.currentRole = user?.roles[0]!;
      })
    ).    
    subscribe();
    this.fetchCategories();
    this.form = this._fb.group({
      content : ['', Validators.required],
      type : ['', Validators.required],
    })
    if(this.currentRole == 'ADMIN'){
      this.form = this._fb.group({
      content : ['', Validators.required],
      type : ['', Validators.required],
      status : ['', Validators.required],
    })
    }
    if(this.data != null){
      this._reclam.findById(this.data.id).subscribe(
        res=>{
          this.form.patchValue({ 
            content : res.data!.content,
            type : res.data!.type,
          });
          if(this.currentRole == 'ADMIN'){
            this.form.patchValue({ 
            content : res.data!.content,
            type : res.data!.type,
            status : res.data!.status,
          });
          }
        }
      )
    }    
  }

  fetchCategories(){
    this._category.findAll().subscribe(
      res=>{
        this.categories = res.data!;
      }
    )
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
        const payload = {
          content : this.form.value.title,
          userId : this.currentUserId,
          type : this.form.value.type,
          status : this.form.value.status,
        }
        if(this.data == null){
          return this._reclam.create(payload)
        }
        return this._reclam.udpate(this.data.id, payload)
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
