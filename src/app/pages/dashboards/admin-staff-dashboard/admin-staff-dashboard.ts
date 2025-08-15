import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { AuthService } from '../../../services/auth.service';
import { Router } from '@angular/router';
import { Profile } from '../../auth/profile/profile';
import { StaffAdminProfile } from '../../auth/staff-admin-profile/staff-admin-profile';

@Component({
  selector: 'app-admin-staff-dashboard',
  imports: [CommonModule, StaffAdminProfile],
  templateUrl: './admin-staff-dashboard.html',
  styleUrl: './admin-staff-dashboard.css'
  // template: `<h1>Admin/Staff Dashboard</h1>`
})
export class AdminStaffDashboard {

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  onLogout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

}
