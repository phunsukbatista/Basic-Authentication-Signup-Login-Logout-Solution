// src/app/app-routing.module.ts
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from '../app/app/auth/login/login.component';
import { SignupComponent } from './app/auth/signup/signup.component';
import { HomeComponent } from './app/home/home.component';

const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'signup', component: SignupComponent },
  { path: 'home', component: HomeComponent },  // Protect home route with auth guard
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],  // Use RouterModule.forRoot to define routes
  exports: [RouterModule]
})
export class AppRoutingModule { }
