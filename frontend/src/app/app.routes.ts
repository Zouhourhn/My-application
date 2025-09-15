import { Routes } from '@angular/router';
import { BlankComponent } from './layouts/blank/blank.component';
import { FullComponent } from './layouts/full/full.component';
import { AuthGuard } from './core/guards/auth.guard';
import { AccountSettingHomeComponent } from './pages/account-settings/account-setting-home/account-setting-home.component';
import { AdminGuard } from './core/guards/admin.guard';
import { RecruteurGuard } from './core/guards/recruteur.guard';
import { UserGuard } from './core/guards/user.guard';

export const routes: Routes = [
  // ==================== shared routes =========================================
  {
    path: '',
    component: FullComponent,
    children: [
      {
        path: '',
        redirectTo: '/auth',
        pathMatch: 'full',
      },
      {
        path: 'account',
        component: AccountSettingHomeComponent,
        children: [
          {
            path: '',
            loadChildren: () =>
              import('./pages/account-settings/account-settings.routes').then(
                (m) => m.AccountSettingsRoutes
              ),
          },
        ],
      },
      {
        path: 'calendar',
        // canActivate : [ AuthGuard ],
        loadComponent: () =>
          import('./pages/my-calendar/my-calendar.component').then((m) => m.MyCalendarComponent),
      },    
      //======================== path for routes by role ============================
      {
        path: 'admin',
        canActivate : [ AuthGuard, AdminGuard ],
        children: [
          {
            path: '',
            loadChildren: () =>
              import('./routes/admin1.routes').then(
                (m) => m.Admin1Routes
              ),
          },
        ],
      },
      {
        path: 'recruteur',
        canActivate : [ AuthGuard, RecruteurGuard ],
        children: [
          {
            path: '',
            loadChildren: () =>
              import('./routes/recruteur.routes').then(
                (m) => m.RecruteurRoutes
              ),
          },
        ],
      },
      {
        path: 'user',
        canActivate : [ AuthGuard, UserGuard ],
        children: [
          {
            path: '',
            loadChildren: () =>
              import('./routes/user.routes').then(
                (m) => m.UserRoutes
              ),
          },
        ],
      },
    ],
  },
  // =================== authentication route =============================
  {
    path: 'auth',
    component: BlankComponent,
    children: [
      {
        path: '',
        loadChildren: () =>
          import('./pages/authentication/authentication.routes').then(
            (m) => m.AuthenticationRoutes
          ),
        },
    ],
  },
  // =================== else =============================
  {
    path: '**',
    loadComponent: ()=> import('./pages/page_not_found/page-not-found.component').then(m=>m.AppErrorComponent),
  },
];
