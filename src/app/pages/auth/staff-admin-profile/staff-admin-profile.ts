import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProfileService, StaffAdminProfileDto  } from '../../../services/profile.service';
import { MatCardModule } from '@angular/material/card';
import { MatListModule } from '@angular/material/list';
import { MatDividerModule } from '@angular/material/divider';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../../services/auth.service';
import { MatChipsModule } from '@angular/material/chips';

@Component({
  selector: 'app-staff-admin-profile',
  imports: [
     CommonModule,
    MatCardModule,
    MatListModule,
    MatDividerModule,
    MatProgressSpinnerModule,
    MatButtonModule,
    MatIconModule,
    RouterModule,
    MatChipsModule  
  ],
  templateUrl: './staff-admin-profile.html',
  styleUrl: './staff-admin-profile.css'
})
export class StaffAdminProfile implements OnInit {
  profile: StaffAdminProfileDto | null = null;
  isLoading = true;
  error: string | null = null;

  constructor(
    private profileService: ProfileService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    if (this.authService.isAdminOrStaff()) {
      this.loadProfile();
    } else {
      this.error = 'Access denied. Staff/Admin profile only.';
      this.isLoading = false;
    }
  }

    get isAdmin(): boolean {
    return this.authService.isAdmin();
  }

  loadProfile(): void {
    this.isLoading = true;
    this.error = null;
    
    this.profileService.getStaffAdminProfile().subscribe({
      next: (data) => {
        this.profile = data;
        this.isLoading = false;
      },
      error: (err) => {
        this.error = err.message || 'Failed to load profile';
        this.isLoading = false;
      }
    });
  }

  formatDate(dateString: string | null | undefined): string {
    if (!dateString) return 'Not specified';
    return new Date(dateString).toLocaleDateString();
  }

  getRoleBadgeColor(): string {
    if (!this.profile) return '';
    return this.profile.role === 'ADMIN' ? 'accent' : 'primary';
  }
}