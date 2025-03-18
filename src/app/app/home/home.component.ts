// src/app/home/home.component.ts
import { Component, OnInit } from '@angular/core';
import { AuthService } from '../auth/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  currentUser: any;

  constructor(private authService: AuthService, private router: Router) { }

  ngOnInit(): void {
    // Get the current user info (if logged in)
    this.currentUser = this.authService.currentUserValue;

    // If no user is logged in, redirect to login page
    if (!this.currentUser) {
      this.router.navigate(['/login']);
    }
  }

  // Logout method
  logout(): void {
    this.authService.logout();
  }
}
