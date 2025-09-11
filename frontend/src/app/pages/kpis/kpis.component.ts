import { Component, OnInit, AfterViewInit, ViewChild, ElementRef, OnDestroy } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { MatOptionModule } from "@angular/material/core";
import { MatIconModule } from "@angular/material/icon";
import { MatCardModule } from "@angular/material/card";
import { Chart, LinearScale, BarController, BarElement, CategoryScale, Tooltip, Legend } from 'chart.js';
import { NgApexchartsModule } from "ng-apexcharts";
import { MatProgressBar, MatProgressBarModule } from "@angular/material/progress-bar";
import { MatProgressSpinner, MatProgressSpinnerModule } from "@angular/material/progress-spinner";
import { MatExpansionModule } from "@angular/material/expansion";
import { MatListModule } from "@angular/material/list";
import {
  ApexAxisChartSeries,
  ApexChart,
  ApexXAxis,
  ApexTitleSubtitle
} from "ng-apexcharts";

export type ChartOptions = {
  series: ApexAxisChartSeries;
  chart: ApexChart;
  xaxis: ApexXAxis;
  title: ApexTitleSubtitle;
};
interface Project {
  _id: string;
  Projectname: string;
  dateDebut: string;
  dateFin: string;
  duration: number;

}

interface SatisfactionData {
  averageRating: number;
  totalRated: number;
  distribution: {
    project: string;
    rating: number;
    client: string;
  }[];
}

interface ProjectFiles {
  projectName: string;
  fileCount: number;
  fileTypes: string[];
}


interface FileTypeStats {
  fileType: string;
  count: number;
  projectCount: number;
}

interface ProjectWithoutDeliverables {
  projectId: string;
  projectName: string;
  status: string;
  startDate: Date;
  endDate: Date;
  daysSinceStart?: number;
  isLate?: boolean;
  daysOverdue?: number;
}

@Component({
  selector: 'app-kpi-dashboard',
  standalone: true,
  imports: [CommonModule, MatOptionModule, MatIconModule, MatCardModule, NgApexchartsModule, MatExpansionModule, MatListModule, MatProgressBarModule, MatProgressSpinnerModule],
  templateUrl: 'kpis.component.html',
  styleUrls: ['kpis.component.scss']
})


export class KpisComponent implements OnInit {
  teamSizeData: any = {};
  timeComparisonData: any[] = [];
  workloadData: any[] = [];
  turnoverData: any = {};
  riskyProjects: any[] = [];
  files: any[] = [];
  chartData: any = {};
  activePeriod: 'weekly' | 'monthly' = 'monthly'; // Par défaut: mensuel
  longestProjects: { name: string, duration: number }[] = [];
  shortestProjects: { name: string, duration: number }[] = [];
  avgRetoursPerClient: any[] = []; 
  satisfactionData?: SatisfactionData;
  data: any[] = [];
  mostReliableEngineer: any = null;
  noDeliverableProjects = 0;
  lateTaskRate = 0;
  currentLateTasks = 0;
  avgDurationChart: any = {};
  deliveryConformityRate = 0;
  filesPerProject: any[] = [];
  avgFiles = 0;
  projectsTotal: number = 0;
  avgDuration: number = 0;
  onTimeRate = 0;
  lateProjects = 0;
  teams: any[] = [];
  statusRatio = {
    completed: 0,
    inProgress: 0,
    pending: 0
  };
 project: ProjectWithoutDeliverables[] = [];
  alertLevel: 'high' | 'medium' | 'low' = 'low';
  complianceRate: number = 0;
   projects: ProjectFiles[] = [];
  fileTypes: FileTypeStats[] = [];
  isLoading = true;
  activeTab: 'projects' | 'types' = 'projects';

  projectsRatioChart: any = {
    series: [0, 0], 
    chart: {
      type: 'donut',
      height: 300
    },
    labels: ['En cours', 'Terminés'],
    colors: ['#FF6384', '#36A2EB'],
    responsive: [{
      options: {
        chart: { width: 100 }
      }
    }],
    plotOptions: {
      pie: {
        donut: {
          labels: {
            show: false,
            total: {
              show: false,
              label: 'Total',
              formatter: () => this.projectsTotal.toString()
            }
          }
        }
      }
    }
  };
 public chartOptions: Partial<ChartOptions> = {
    series: [
      {
        name: "Nombre de fichiers",
        data: []   // on remplit après depuis l'API
      }
    ],
    chart: {
      type: "bar",
      height: 350
    },
    title: {
      text: "📂 Nombre de fichiers par projet"
    },
    xaxis: {
      categories: []  // noms des projets
    }
  };

  
  public teamLeadersChart: any = {
    series: [{
      name: 'Projets',
      data: [] 
    }],
    chart: {
      type: 'bar',
      height: 350,
      toolbar: { show: false }
    },
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: '60%',
        
      }
    },
    dataLabels: { enabled: false },
    colors: ['#e1924d'],
    xaxis: {
      categories: [] 
    },
    yaxis: {
      title: { text: 'Nombre de projets' },
      tickPlacement: "on",

    },
    tooltip: {
      y: {
        formatter: (val: number) => `${val} projets`
      }
    }
  };

  public enginnerChart: any = {
    series: [{
      name: 'Projets',
      data: [] 
    }],
    chart: {
      type: 'bar',
      height: 350,
      toolbar: { show: false }
    },
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: '60%',
        
      }
    },
    dataLabels: { enabled: false },
    colors: ['#118b79ff'],
    xaxis: {
      categories: [] 
    },
    yaxis: {
      title: { text: 'Nombre de projets' },
      tickPlacement: "on",

    },
    tooltip: {
      y: {
        formatter: (val: number) => `${val} projets`
      }
    }
  };

 public retourChart: any = {
  series: [
    {
      name: "Moyenne de retours",
      data: []
    }
  ],
  chart: {
    type: "bar",
    height: 350
  },
  title: {
    text: "🔄 Retours moyens par client"
  },
  xaxis: {
    categories: []
  }
};
lateTasksRate: number = 0;


  
  constructor(private http: HttpClient) {
  }

  ngOnInit(): void {
    this.loadAvgDuration();
    this.loadData();
    // Top 5 projets longs
this.http.get<any[]>('http://localhost:3002/api/kpis/top-5-longest-projects')
  .subscribe(res => this.longestProjects = res);

// Top 5 projets courts
this.http.get<any[]>('http://localhost:3002/api/kpis/top-5-shortest-projects')
  .subscribe(res => this.shortestProjects = res);
  //nombre de projets par chef d'equipe
  this.loadTeamLeadersData();
  
  //nombre de projets en cours et terminés
  this.loadProjectsRatio();
  this.loadEnginnerData();

  //durée moyenne des projets   
  this.http.get<{ avgDuration: string }>('http://localhost:3002/api/kpis/average-project-duration')
  .subscribe(res => this.avgDuration = parseFloat(res.avgDuration));
    

  //taux de projets livrés à temps
  this.http.get<{ onTimeDeliveryRate: number }>('http://localhost:3002/api/kpis/on-time-delivery-rate')
      .subscribe(res => this.onTimeRate = res.onTimeDeliveryRate);

  //nombre de projets en retard 
  this.http.get<{ lateProjects: number }>('http://localhost:3002/api/kpis/late-projects-count')
      .subscribe(res => this.lateProjects = res.lateProjects);

  //nombre de projets terminées
  this.http.get<any>('http://localhost:3002/api/kpis/project-status-ratio')
  .subscribe(res => this.statusRatio = res);

  this.http.get<any>('http://localhost:3002/api/kpis/late-task-rate')
      .subscribe({ next: (res) => this.lateTasksRate = res.lateRate,
      error: (err) => console.error(err)});

    this.http.get<{ currentLateTasks: number }>('http://localhost:3002/api/kpis/current-late-tasks')
      .subscribe(r => this.currentLateTasks = r.currentLateTasks);


       this.http.get<any[]>('http://localhost:3002/api/kpis/engineers-occupancy')
      .subscribe(res => this.data = res);

      this.http.get<any>('http://localhost:3002/api/kpis/most-reliable-engineer')
  .subscribe(res => this.mostReliableEngineer = res);


 this.http.get<SatisfactionData>('http://localhost:3002/api/kpis/client-satisfaction').subscribe({
      next: (data) => {
        this.satisfactionData = data;
      },
      error: (err) => console.error('Erreur:', err)
    });

   this.http.get<any>('http://localhost:3002/api/kpis/delivery-conformity-rate')
      .subscribe({
        next: (res) => this.complianceRate = res.complianceRate,
        error: (err) => console.error(err)
      });

  this.http.get<any[]>('http://localhost:3002/api/kpis/average-returns-per-client')
    .subscribe(res => this.avgRetoursPerClient = res);
this.http.get<any[]>('http://localhost:3002/api/kpis/files-per-project')
      .subscribe(res => {
        this.chartOptions.series = [
          {
            name: "Nombre de fichiers",
            data: res.map(p => p.totalFiles)
          }
        ];
        this.chartOptions.xaxis = {
          categories: res.map(p => p.Projectname)
        };
      });

  this.http.get<any>('http://localhost:3002/api/kpis/average-files-per-project')
    .subscribe(res => this.avgFiles = res.avgFiles);
   
    this.loadAllData();

    this.http.get<any[]>('http://localhost:3002/api/kpis/average-returns-per-client')
    .subscribe(res => {
      this.retourChart.series = [
        {
          name: "Moyenne de retours",
          data: res.map(c => c.averageRetours)
        }
      ];
      this.retourChart.xaxis = {
        categories: res.map(c => c.clientName)
      };
    });


    
  }

  

loadTeamLeadersData() {
    this.http.get<any>('http://localhost:3002/api/kpis/projects-by-team-leaders').subscribe({
      next: (response) => {
        if (response.success) {
          this.teamLeadersChart.xaxis.categories = 
            response.data.map((item: any) => item.leaderName);
          
          this.teamLeadersChart.series[0].data = 
            response.data.map((item: any) => item.projectCount);
        }
      },
      error: (err) => {
        console.error('Erreur:', err);
        this.teamLeadersChart.xaxis.categories = ['Erreur de chargement'];
        this.teamLeadersChart.series[0].data = [0];
      }
    });
  }

  
   loadProjectsRatio() {
    this.http.get<any>('http://localhost:3002/api/kpis/projects/stats').subscribe({
      next: (data) => {
        this.projectsRatioChart.series = [
          data.inProgress,
          data.completed
        ];
        this.projectsTotal = data.inProgress + data.completed;
      },
      error: (err) => console.error('Erreur:', err)
    });
  }

  loadEnginnerData() {
   this.http.get<any[]>('http://localhost:3002/api/kpis/projects-by-engineer').subscribe(data => {
      const labels = data.map(item => item._id); // nom ingénieur
      const values = data.map(item => item.count); // nombre de projets

      this.enginnerChart.series = [{
        name: "Projets",
        data: values
      }];

      this.enginnerChart.xaxis.categories = labels;
    });
  }

   loadAvgDuration() {
    this.http.get<any[]>('http://localhost:3002/api/kpis/avg-task-duration').subscribe(data => {
      this.avgDurationChart = {
        series: [{ name: 'Durée moyenne (h)', data: data.map(d => d.avgDurationHours) }],
        chart: { type: 'bar', height: 350 },
        xaxis: { categories: data.map(d => d.engineer) },
        title: { text: 'Durée moyenne des tâches par ingénieur' }
      };
    });
  }

 loadData() {
    this.http.get<any[]>('http://localhost:3002/api/kpis/completed-tasks').subscribe(data => {
      this.chartData = {
        series: [{ 
          name: this.activePeriod === 'weekly' ? 'Tâches/semaine' : 'Tâches/mois',
          data: data.map(d => d.tasksCompleted) 
        }],
        chart: { type: 'bar', height: 350 },
        xaxis: { categories: data.map(d => d.engineer) },
        title: { 
          text: this.activePeriod === 'weekly' 
            ? 'Tâches complétées (7 derniers jours)' 
            : 'Tâches complétées (30 derniers jours)'
        }
      };
    });



  }
  setPeriod(period: 'weekly' | 'monthly') {
    this.activePeriod = period;
    this.loadData();
  }

   loadProjectFiles(): void {
    this.http.get<ProjectFiles[]>('http://localhost:3002/api/kpis/files-by-project').subscribe({
      next: (data) => {
        this.projects = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Erreur:', err);
        this.isLoading = false;
      }
    });
  }

  getFileIcon(fileType: string): string {
    const type = fileType.toLowerCase();
    if (type.includes('pdf')) return 'picture_as_pdf';
    if (type.includes('doc')) return 'description';
    if (type.includes('image')) return 'image';
    if (type.includes('zip')) return 'folder_zip';
    return 'insert_drive_file';
  }


  getFileTypeIcon(fileType: string): string {
    const type = fileType.toLowerCase();
    if (type.includes('pdf')) return 'picture_as_pdf';
    if (type.includes('doc') || type.includes('word')) return 'description';
    if (type.includes('image') || type.includes('img')) return 'image';
    if (type.includes('zip') || type.includes('archive')) return 'folder_zip';
    if (type.includes('code') || type.includes('script')) return 'code';
    return 'insert_drive_file';
  }

 loadProjectsWithoutDeliverables(): void {
    this.http.get<ProjectWithoutDeliverables[]>('http://localhost:3002/api/kpis/projects-without-delivery-files').subscribe({
      next: (data) => {
        this.project = data;
        this.calculateAlertLevel();
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Erreur:', err);
        this.isLoading = false;
      }
    });
  }

  calculateAlertLevel(): void {
    const lateProjects = this.project.filter(p => p.isLate);
    const completedWithoutFiles = this.project.filter(p => p.status === 'Completed');
    
    if (lateProjects.length > 0 || completedWithoutFiles.length > 0) {
      this.alertLevel = 'high';
    } else if (this.project.length > 5) {
      this.alertLevel = 'medium';
    } else {
      this.alertLevel = 'low';
    }
  }

  getStatusIcon(status: string): string {
    switch (status) {
      case 'Completed': return 'check_circle';
      case 'In Progress': return 'hourglass_empty';
      case 'Overdue': return 'warning';
      default: return 'help';
    }
  }

  getStatusColor(status: string): string {
    switch (status) {
      case 'Completed': return '#10b981';
      case 'In Progress': return '#f59e0b';
      case 'Overdue': return '#ef4444';
      default: return '#64748b';
    }
  }

  loadAllData() {
    // Charger toutes les données en parallèle
    Promise.all([
      this.http.get('http://localhost:3002/api/kpis/team-size').toPromise(),
      this.http.get('http://localhost:3002/api/kpis/time-comparison').toPromise(),
      this.http.get('http://localhost:3002/api/kpis/workload').toPromise(),
      this.http.get('http://localhost:3002/api/kpis/engineer-turnover').toPromise(),
      this.http.get('http://localhost:3002/api/kpis/risky-projects').toPromise()
    ]).then(([teamSize, timeComp, workload, turnover, risky]) => {
      this.teamSizeData = teamSize;
      this.timeComparisonData = Array.isArray(timeComp) ? timeComp : [];
      this.workloadData = Array.isArray(workload) ? workload : [];
      this.turnoverData = turnover;
      this.riskyProjects = Array.isArray(risky) ? risky : [];
      this.isLoading = false;
    }).catch(err => {
      console.error('Erreur:', err);
      this.isLoading = false;
    });
  }



 
}

