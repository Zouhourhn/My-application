import { Routes } from '@angular/router';
import { OfferApplicationDetailsComponent } from '../pages/offer-application-details/offer-application-details.component';

export const RecruteurRoutes: Routes = [
    {
        path : '',
        redirectTo : 'dashboard',
        pathMatch : 'full'
    },
    {
        path : 'dashboard',
        loadComponent : ()=>import('../pages/recruteur-dashboard/recruteur-dashboard.component').then(m => m.RecruteurDashboardComponent)
    },
    {
        path : "offres",
        data : {
            role : 'RECRUTEUR',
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
                loadComponent : ()=>import('../pages/offer-applications/offer-applications.component').then(m=>m.OfferApplicationsComponent),
            }
        ]
    },
    {
        path : "entretiens",
        data : {
            role : 'RECRUTEUR',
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
                role : 'RECRUTEUR',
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
