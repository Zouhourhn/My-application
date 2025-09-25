import { Component, OnInit } from '@angular/core';
import { ApplicationService } from 'src/app/core/services/application.service';
import { AuthService } from 'src/app/core/services/auth.service';
import { EntretienService } from 'src/app/core/services/entretien.service';
import { OffreService } from 'src/app/core/services/offre.service';
import { SharedModule } from 'src/app/shared/shared/shared.module';

@Component({
  selector: 'app-user-dashboard',
  standalone: true,
  imports: [
    SharedModule
  ],
  templateUrl: './user-dashboard.component.html',
  styleUrl: './user-dashboard.component.scss'
})
export class UserDashboardComponent implements OnInit{

  constructor(
      private _application : ApplicationService,
      private _entretien : EntretienService,
      private _offers : OffreService,
      private _auth : AuthService
    ){}
  
    entretiens  = 0;
    applications =0;
    offres = 0;
    currentUserId : string;
  
    ngOnInit(): void {
      this.initUser();
      this.fetchApplications();
      this.fetchEntretiens();
      this.fetchOffers();
    }
  
    initUser(){
      this._auth.authenticatedUser$.subscribe(
        user => {
          this.currentUserId = user!.id;
        }
      )
    }
  
    fetchApplications(){
      this._application.findByUser(this.currentUserId).subscribe(
        res=>{
          this.applications = res.data!.length;
        }
      )
    }
    fetchOffers(){
      this._offers.findByUser(this.currentUserId).subscribe(
        res=>{
          this.offres = res.data!.length;
        }
      )
    }
    
    fetchEntretiens(){
      this._entretien.findByUser(this.currentUserId).subscribe(
        res=>{
          this.entretiens = res.data!.length;
        }
      )
    }
}
