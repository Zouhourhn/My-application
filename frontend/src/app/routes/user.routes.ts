import { Routes } from '@angular/router';
import { OfferApplicationDetailsComponent } from '../pages/offer-application-details/offer-application-details.component';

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
        data : {
            role : 'USER',
        },
        children : [
            {
                path : '',
                redirectTo : '',
                pathMatch : 'full'
            },
            {
                path : '',
                loadComponent : ()=>import('../pages/offres/offres.component').then(m=>m.OffresComponent),
            },
            {
                path : ':id/applications',
                loadComponent : ()=>import('../pages/offres/offres.component').then(m=>m.OffresComponent),
            }
        ]
    },
    {
        path : "entretiens",
        data : {
            role : 'USER',
        },
        children : [
            {
                path : '',
                redirectTo : '',
                pathMatch : 'full'
            },
            {
                path : '',
                loadComponent : ()=>import('../pages/entretiens/entretiens.component').then(m=>m.EntretiensComponent),
            },
        ]
    },
    {
        path : "applications",
        data : {
            role : 'USER',
        },
        children : [
            {
                path : '',
                redirectTo : '',
                pathMatch : 'full'
            },
            {
                path : '',
                loadComponent : ()=>import('../pages/applications/applications.component').then(m => m.ApplicationsComponent),
            },
            {
                path : ':id',
                loadComponent : ()=>import('../pages/offer-application-details/offer-application-details.component').then(m => OfferApplicationDetailsComponent),
            }
        ]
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
