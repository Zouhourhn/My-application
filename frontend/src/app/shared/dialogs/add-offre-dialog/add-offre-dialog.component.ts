import { Component, Inject, Optional } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MessageService } from 'src/app/core/services/message.service';
import { SharedModule } from '../../shared/shared.module';
import { CurriculumService } from 'src/app/core/services/curriculum.service';
import { AuthService } from 'src/app/core/services/auth.service';
import { switchMap } from 'rxjs';
import { CategoryService } from 'src/app/core/services/category.service';
import { Category } from 'src/app/core/models/category.model';
import { OffreService } from 'src/app/core/services/offre.service';

@Component({
  selector: 'app-add-offre-dialog',
  standalone: true,
  imports: [
    SharedModule
  ],
  templateUrl: './add-offre-dialog.component.html',
  styleUrl: './add-offre-dialog.component.scss'
})
export class AddOffreDialogComponent {

  constructor(
    private _cv : CurriculumService,
    private _fb : FormBuilder,
    private _message : MessageService,
    private _auth : AuthService,
    private _category : CategoryService,
    private _offre: OffreService,
    public dialogRef: MatDialogRef<AddOffreDialogComponent>,
    @Optional() @Inject(MAT_DIALOG_DATA) public data: any
  ){}

  form : FormGroup;
  selectedImagePreview : any;
  userImage : any;
  alignhide = true;
  categories : Category[] = [];
  competences : string[] = ['JAVA', 'SPRING', 'SQL'];

  ngOnInit(): void {
    this.fetchCategories();
    this.form = this._fb.group({
      title : ['', Validators.required],
      category : ['', Validators.minLength(1)],
      description : ['', Validators.required],
      competences : ['']
    })
    if(this.data != null){
      this._offre.findById(this.data.id).subscribe(
        res=>{
          this.form.patchValue({ 
            title : res.data!.title,
            category : res.data!.category.id,
            description : res.data!.description,
          });
          this.competences = res.data!.competences.map(c => c.title)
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

  handleKeyEnter(event : any){
    this.competences = [...this.competences, event.target.value.toUpperCase()];
    this.form.get('competences')?.reset();
    event.preventDefault();
  }

  get f(){
    return this.form.controls;
  }

  deleteCompetence(item : string){
    this.competences = this.competences.filter(c => c !== item)
  }

  submit(){
    if(!this.form.valid) {
      this._message.showErrorMessage('Please provide all fields');
      return;
    }

    this._auth.authenticatedUser$.pipe(
      switchMap(user=>{
        const payload = {
          title : this.form.value.title,
          description : this.form.value.description,
          recruteurId : user!.id,
          categoryId : this.form.value.category,
          competences : this.competences
        }
        if(this.data == null){
          return this._offre.create(payload)
        }
        return this._offre.udpate(this.data.id, payload)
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
