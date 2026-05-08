import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login';
import { AppComponent } from './app';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'dashboard', component: AppComponent },
  { path: '**', redirectTo: '/login' } // Redirection pour les routes inconnues
];