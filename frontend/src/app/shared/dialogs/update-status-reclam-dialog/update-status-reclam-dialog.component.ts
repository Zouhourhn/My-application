import { Component, Inject, Optional } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MessageService } from 'src/app/core/services/message.service';
import { SharedModule } from '../../shared/shared.module';
import { CurriculumService } from 'src/app/core/services/curriculum.service';
import { AuthService } from 'src/app/core/services/auth.service';
import { switchMap, tap } from 'rxjs';
import { ReclamService } from 'src/app/core/services/reclam.service';
import { Reclam } from 'src/app/core/models/reclam.model';

@Component({
  selector: 'app-update-status-reclam-dialog',
  standalone: true,
  imports: [
    SharedModule
  ],
  templateUrl: './update-status-reclam-dialog.component.html',
  styleUrl: './update-status-reclam-dialog.component.scss'
})
export class UpdateStatusReclamDialogComponent {

  constructor(
    private _cv : CurriculumService,
    private _fb : FormBuilder,
    private _message : MessageService,
    private _auth : AuthService,
    private _reclam: ReclamService,
    public dialogRef: MatDialogRef<UpdateStatusReclamDialogComponent>,
    @Optional() @Inject(MAT_DIALOG_DATA) public data: any
  ){}

  form : FormGroup;
  selectedImagePreview : any;
  userImage : any;
  alignhide = true;
  currentUserId : string;
  currentRole : string;
  reclam : Reclam;
  loading = true;

  ngOnInit(): void {
    this._auth.authenticatedUser$.pipe(
      tap(user=>{
        this.currentUserId = user!.id;
        this.currentRole = user?.roles[0]!;
      })
    ).    
    subscribe();

    this.form = this._fb.group({
      status : ['', Validators.required],
    });

    this._reclam.findById(this.data.id).subscribe(
        res=>{
          this.loading = false;
          this.reclam = res.data!;
          this.form.patchValue({ 
            status : res.data!.status,
          });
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
          status : this.form.value.status,
        }
        return this._reclam.resolve(this.data.id, payload.status)
      })
    ).subscribe(
        res => {
          this.dialogRef.close({ data : res.data })
          this._message.showSuccessMessage(res.message);
        }
      );     
    
  }
}
