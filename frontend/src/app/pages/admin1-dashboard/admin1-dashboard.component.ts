import { Component, OnInit } from '@angular/core';
import { ApplicationService } from 'src/app/core/services/application.service';
import { AuthService } from 'src/app/core/services/auth.service';
import { EntretienService } from 'src/app/core/services/entretien.service';
import { OffreService } from 'src/app/core/services/offre.service';
import { ReclamService } from 'src/app/core/services/reclam.service';
import { UserService } from 'src/app/core/services/users.service';
import { SharedModule } from 'src/app/shared/shared/shared.module';

@Component({
  selector: 'app-admin1-dashboard',
  standalone: true,
  imports: [
    SharedModule
  ],
  templateUrl: './admin1-dashboard.component.html',
  styleUrl: './admin1-dashboard.component.scss'
})
export class Admin1DashboardComponent implements OnInit{

  constructor(
        private _application : ApplicationService,
        private _entretien : EntretienService,
        private _offers : OffreService,
        private _auth : AuthService,
        private _user : UserService,
        private _reclams : ReclamService,
      ){}
    
      entretiens  = 0;
      applications =0;
      offres = 0;
      users = 0;
      reclamations = 0;
      currentUserId : string;
    
      ngOnInit(): void {
        this.initUser();
        this.fetchApplications();
        this.fetchEntretiens();
        this.fetchOffers();
        this.fetchUsers();
        this.fetchReclamations();
      }
    
      initUser(){
        this._auth.authenticatedUser$.subscribe(
          user => {
            this.currentUserId = user!.id;
          }
        )
      }
    
      fetchApplications(){
        this._application.findAll().subscribe(
          res=>{
            this.applications = res.data!.length;
          }
        )
      }
      fetchReclamations(){
        this._reclams.findAll().subscribe(
          res=>{
            this.reclamations = res.data!.length;
          }
        )
      }
      fetchUsers(){
        this._user.findAll().subscribe(
          res=>{
            this.users = res.data!.length;
          }
        )
      }
      fetchOffers(){
        this._offers.findAll().subscribe(
          res=>{
            this.offres = res.data!.length;
          }
        )
      }
      
      fetchEntretiens(){
        this._entretien.findAll().subscribe(
          res=>{
            this.entretiens = res.data!.length;
          }
        )
      }

}
