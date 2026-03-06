import { Routes } from '@angular/router';
import { authGuard } from './guard/auth.guard';

import { LoginComponent }            from './pages/login/login.component';
import { RegisterComponent }         from './pages/register/register.component';
import { DashboardComponent }        from './pages/dashboard/dashboard.component';
import { ChambresComponent }         from './pages/chambres/chambres.component';
import { DetailChambreComponent }    from './pages/detail-chambre/detail-chambre.component';
import { ReservationsComponent }     from './pages/reservations/reservations.component';
import { ProfilComponent }           from './pages/profil/profil.component';
import { AdminComponent }            from './pages/admin/admin.component';
import { GestionChambresComponent }  from './pages/admin/pages/gestion-chambres/gestion-chambres.component';
import { GestionUsersComponent }     from './pages/admin/pages/gestion-users/gestion-users.component';
import { NotFoundComponent }         from './pages/not-found/not-found.component';

export const routes: Routes = [

  // 1. Redirection par défaut → /login
  {
    path: '',
    redirectTo: '/login',
    pathMatch: 'full'
  },

  // 2. Page de connexion (accessible sans être connecté)
  {
    path: 'login',
    component: LoginComponent
  },

  // 3. Page d'inscription (accessible sans être connecté)
  {
    path: 'register',
    component: RegisterComponent
  },

  // 4. Tableau de bord (protégé par AuthGuard)
  {
    path: 'dashboard',
    component: DashboardComponent,
    canActivate: [authGuard]
  },

  // 5. Liste des chambres (protégée par AuthGuard)
  {
    path: 'chambres',
    component: ChambresComponent,
    canActivate: [authGuard]
  },

  // 6. Détail d'une chambre — route dynamique avec :id (protégée)
  {
    path: 'chambres/:id',
    component: DetailChambreComponent,
    canActivate: [authGuard]
  },

  // 7. Liste des réservations (protégée par AuthGuard)
  {
    path: 'reservations',
    component: ReservationsComponent,
    canActivate: [authGuard]
  },

  // 8. Page profil utilisateur (protégée par AuthGuard)
  {
    path: 'profil',
    component: ProfilComponent,
    canActivate: [authGuard]
  },

  // 9. Zone Admin avec routes imbriquées (protégée par AuthGuard)
  {
    path: 'admin',
    component: AdminComponent,
    canActivate: [authGuard],
    children: [
      // /admin → redirige automatiquement vers /admin/gestion-chambres
      {
        path: '',
        redirectTo: 'gestion-chambres',
        pathMatch: 'full'
      },
      // /admin/gestion-chambres
      {
        path: 'gestion-chambres',
        component: GestionChambresComponent
      },
      // /admin/gestion-users
      {
        path: 'gestion-users',
        component: GestionUsersComponent
      }
    ]
  },

  // 10. Ancienne URL redirigée vers /chambres
  {
    path: 'old-rooms',
    redirectTo: '/chambres'
  },

  // 11. Wildcard — TOUJOURS EN DERNIER
  // Toute URL inconnue → page 404
  {
    path: '**',
    component: NotFoundComponent
  }

];
