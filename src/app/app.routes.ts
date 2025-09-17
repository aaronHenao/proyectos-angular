import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login';
import { ProjectListComponent } from './pages/project-list/project-list';
import { ProjectDetailComponent } from './pages/project-detail/project-detail';
import { NotFoundComponent } from './components/not-found/not-found';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [ 
  { path: 'login', component: LoginComponent }, 
  { path: 'proyectos', component: ProjectListComponent, canActivate:[authGuard] }, 
  { path: 'proyecto/:id', component: ProjectDetailComponent, canActivate:[authGuard]  }, 
  { path: '', redirectTo: '/proyectos', pathMatch: 'full'}, 
  { path: '**', component: NotFoundComponent } // Wildcard para página no encontrada]; 
];
