import { Component, OnInit } from '@angular/core';
import { Application } from 'src/app/core/models/application.model';
import { Entretien } from 'src/app/core/models/entretien.model';
import { Offre } from 'src/app/core/models/offre.model';
import { ApplicationService } from 'src/app/core/services/application.service';
import { AuthService } from 'src/app/core/services/auth.service';
import { EntretienService } from 'src/app/core/services/entretien.service';
import { OffreService } from 'src/app/core/services/offre.service';
import { SharedModule } from 'src/app/shared/shared/shared.module';

@Component({
  selector: 'app-recruteur-dashboard',
  standalone: true,
  imports: [
    SharedModule
  ],
  templateUrl: './recruteur-dashboard.component.html',
  styleUrl: './recruteur-dashboard.component.scss'
})
export class RecruteurDashboardComponent implements OnInit {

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
    this._application.findByRecruteur(this.currentUserId).subscribe(
      res=>{
        this.applications = res.data!.length;
      }
    )
  }
  fetchOffers(){
    this._offers.findByRecruteur(this.currentUserId).subscribe(
      res=>{
        this.offres = res.data!.length;
      }
    )
  }
  
  fetchEntretiens(){
    this._entretien.findByRecruteur(this.currentUserId).subscribe(
      res=>{
        this.entretiens = res.data!.length;
      }
    )
  }
}
