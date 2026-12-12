import { Routes } from '@angular/router';
import { MovieList } from './components/movie-list/movie-list';
import { LoginComponent } from './components/auth/login/login.component';
import { authGuard } from './components/auth/auth.guard';
import { RegisterComponent } from './components/auth/register/register.component';
import { ChangePasswordComponent } from './components/auth/change-password/change-password.component';
import { ForgotPasswordComponent } from './components/auth/forgot-password/forgot-password.component';

export const routes: Routes = [
  {
    path: '',
    component: MovieList,
    canActivate: [authGuard]
  },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  {
    path: 'change-password',
    component: ChangePasswordComponent,
    canActivate: [authGuard]
  },
  { path: 'password-reset', component: ForgotPasswordComponent },
  { path: '**', redirectTo: '' },
];
