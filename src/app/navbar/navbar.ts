import { Component } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { RouterModule } from '@angular/router';

import { AuthService } from '../services/auth.service'; 
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { trigger, transition, style, animate } from '@angular/animations';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [
    CommonModule,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatMenuModule,
    RouterModule
  ],
  animations: [
    trigger('fadeInOut', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(-10px)' }),
        animate('200ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
      ]),
      transition(':leave', [
        animate('150ms ease-in', style({ opacity: 0, transform: 'translateY(-10px)' }))
      ])
    ])
  ],
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.css']
})
export class NavbarComponent {
  isServicesOpen = false;
  isDashboardOpen = false;

  constructor(private authService: AuthService, private router: Router) {}

  toggleServices() {
    this.isServicesOpen = !this.isServicesOpen;
    if (this.isServicesOpen) {
      this.isDashboardOpen = false;
    }
  }

  toggleDashboard() {
    this.isDashboardOpen = !this.isDashboardOpen;
    if (this.isDashboardOpen) {
      this.isServicesOpen = false;
    }
  }

  onAnimationDone(event: any) {
    if (event.toState === 'void') {
      // Reset state after animation completes
      this.isServicesOpen = false;
      this.isDashboardOpen = false;
    }
  }

  onAccountClick(): void {
    if (this.authService.isLoggedIn()) {
      this.router.navigate(['/account']);
    } else {
      this.router.navigate(['/login']);
    }
  }

  isAdmin(): boolean {
    return this.authService.getRole() === 'ROLE_ADMIN';
  }

  isAdminOrStaff(): boolean {
    return this.authService.isAdminOrStaff();
  }

  isStaff(): boolean {
    return this.authService.getRole() === 'ROLE_STAFF';
  }
}