import { Component, OnInit} from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatOptionModule } from "@angular/material/core";
import { MatIconModule } from "@angular/material/icon";
import { MatCardModule } from "@angular/material/card";
import { NgApexchartsModule } from "ng-apexcharts";
import { MatProgressSpinnerModule } from "@angular/material/progress-spinner";
import { MatExpansionModule } from "@angular/material/expansion";
import { MatListModule } from "@angular/material/list";
import { ProjectService } from 'src/app/core/services/project.service';
import { SharedModule } from 'src/app/shared/shared/shared.module';
import { EmptyDataComponent } from 'src/app/components/empty-data/empty-data.component';
import { KpiService } from 'src/app/core/services/kpi.service';
import { Project } from 'src/app/core/models/project.model';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/core/services/auth.service';
import { tap } from 'rxjs';
@Component({
  selector: 'app-kpi1-dashboard',
  standalone: true,
  imports: [
    CommonModule, 
    MatOptionModule, 
    MatIconModule, 
    MatCardModule, 
    NgApexchartsModule, 
    MatExpansionModule, 
    MatListModule, 
    MatProgressSpinnerModule,
    SharedModule,
    EmptyDataComponent
  ],
  templateUrl: 'kpis1.component.html',
  styleUrls: ['kpis1.component.scss']
})


export class Kpis1Component implements OnInit {
  constructor(
    private _projectService : ProjectService,
    private _kpiService : KpiService,
    private _router : Router,
    private _authService : AuthService
  ) {
  }

  teamLeaderParticipationsSeries:any = [];
  teamLeaderParticipationsLabels:any = [];
  projectStatusPercentage : { completed : number, pending : number, overdue : number };
  projectStatusPercentageChartOptions : any;
  teamLeadersParticiaptionsChartOptions : any;
  leadersParticipations:any = []
  topShortestAndLonguestProjects : { shortest : { project : Project, duration : number }[], longest : { project : Project, duration : number }[] };

  ngOnInit(): void {    
    this.fetchTeamLeadersParticipations();
    this.fethcKpis();
  }

  initProjectStatusPercentageChartOptions(series : any){
    this.projectStatusPercentageChartOptions = {
          series: [series.completed, series.pending, series.overdue],
          chart: {
          width: 380,
          type: 'pie',
        },
        labels: ['Completed', 'Pending', 'Overdue'],
        responsive: [{
          breakpoint: 480,
          options: {
            chart: {
              width: 200
            },
            legend: {
              position: 'bottom',
              horizontalAlign : 'center'
            }
          }
        }]
      };

  }

  fethcKpis(){
    this._kpiService.getProjectsKpis().subscribe(
      res => {
        this.topShortestAndLonguestProjects = res.data.topShortestLonguestProjects
        this.initProjectStatusPercentageChartOptions(res.data.projectStatusPercentage)
      }
    );
  }

  goToProject(id : string){
      this._authService.authenticatedUser$.pipe(
        tap(user =>{
          this._router.navigate(['projects', id, 'main', 'details'])
        })
      ).subscribe();
    }

    fetchTeamLeadersParticipations(){
    this._projectService.findTeamLeadersParticipations().subscribe(
      res=>{
        this.teamLeaderParticipationsSeries = res.data!.map(e => e.participations);
        this.teamLeaderParticipationsLabels = res.data!.map(e => e.leader.fullName);
        this.leadersParticipations = res.data;
        this.initTeamLeadersParticiaptionsChart()
      }
    )
  }

  initTeamLeadersParticiaptionsChart(){
    this.teamLeadersParticiaptionsChartOptions = {
      series: [
        {
          name: "Servings",
          data: this.teamLeaderParticipationsSeries
        }
      ],
      annotations: {
        points: [
          {
            x: "Bananas",
            seriesIndex: 0,
            label: {
              borderColor: "#775DD0",
              offsetY: 0,
              style: {
                color: "#fff",
                background: "#775DD0"
              },
              text: "Bananas are good"
            }
          }
        ]
      },
      chart: {
        height: 250,
        type: "bar"
      },
      plotOptions: {
        bar: {
          columnWidth: "50%",
          endingShape: "rounded"
        }
      },
      dataLabels: {
        enabled: false
      },
      stroke: {
        width: 2
      },

      grid: {
        row: {
          colors: ["#fff", "#f2f2f2"]
        }
      },
      xaxis: {
        labels: {
          rotate: -45
        },
        categories: this.teamLeaderParticipationsLabels,
        tickPlacement: "on"
      },
      yaxis: {
        title: {
          text: "Servings"
        }
      },
      fill: {
        type: "gradient",
        gradient: {
          shade: "light",
          type: "horizontal",
          shadeIntensity: 0.25,
          gradientToColors: undefined,
          inverseColors: true,
          opacityFrom: 0.85,
          opacityTo: 0.85,
          stops: [50, 0, 100]
        }
      }
    };
  }

}

