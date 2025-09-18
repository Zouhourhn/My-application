import { Routes } from '@angular/router';

export const UserRoutes: Routes = [
    {
        path : '',
        redirectTo : 'dashboard',
        pathMatch : 'full'
    },
    {
        path : 'dashboard',
        loadComponent : ()=>import('../pages/user-dashboard/user-dashboard.component').then(m => m.UserDashboardComponent)
    },
    {
        path : "curriculum",
        loadComponent : ()=>import('../pages/curriculum/curriculum.component').then(m=>m.CurriculumComponent)
    },
    {
        path : "offres",
        loadComponent : ()=>import('../pages/offres/offres.component').then(m=>m.OffresComponent),
        data : {
            role : 'USER',
        }
    }
    // {
    //     path : 'projects',
    //     // loadComponent : ()=>import('../pages/projects/projects.component').then(m => m.ProjectsComponent),
    //     data : {
    //         role : 'Client'
    //     },
    //     children : [
    //         {
    //             path : '',
    //             redirectTo : '',
    //             pathMatch : 'full'
    //         },
    //         {
    //             path : '',
    //             loadComponent : ()=>import('../pages/projects/projects.component').then(m => m.ProjectsComponent),
    //         },
    //         {
    //             path : ':id',
    //             loadChildren : ()=>import('../pages/project-details/project-details.routes').then(m => m.ProjectDetailsRoutes)
    //         },
    //     ]
    // },
    // {
    //     path : 'reclamations',
    //     loadComponent : ()=>import('../pages/reclamations/reclamations.component').then(m => m.ReclamationsComponent),
    //     data : {
    //         role : 'Client',
    //     }
    // }
];
