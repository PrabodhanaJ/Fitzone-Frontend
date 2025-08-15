import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { QueryService } from '../../../../services/query.service';
import { AuthService } from '../../../../services/auth.service';
import { FormsModule } from '@angular/forms';
import { CommonModule, DatePipe, NgClass, NgFor } from '@angular/common';
import { QueryListComponent } from '../quer-list/query-list';

import { MatTabsModule } from '@angular/material/tabs';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatOptionModule } from '@angular/material/core';
import { MatButtonModule } from '@angular/material/button';
import { StaffProfile, StaffService } from '../../../../services/staff.service';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatIconModule } from '@angular/material/icon'

@Component({
  selector: 'app-admin-queries',
  standalone: true,
  imports: [
    FormsModule,
    CommonModule,
    DatePipe,
    QueryListComponent,
    MatTabsModule,
    MatCardModule,
    MatFormFieldModule,
    MatSelectModule,
    MatOptionModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    MatIconModule,
],
  templateUrl: './admin-query-management.html',
  styleUrl: './admin-query-management.css'

})


export class AdminQueriesComponent implements OnInit {
    currentTab = 0;
  pendingQueries: any[] = [];
  assignedQueries: any[] = [];
  resolvedQueries: any[] = [];
  staffMembers: any[] = [];
  isLoadingStaff = false;
  staffLoadError: string | null = null;

  constructor(
    private queryService: QueryService,
    private authService: AuthService,
    private staffService: StaffService, // Inject StaffService
    private router: Router
  ) {}

  ngOnInit() {
    if (!this.authService.isAdminOrStaff()) {
      this.router.navigate(['/']);
      return;
    }
    this.loadPendingQueries();
    this.loadStaffMembers();
  }

 loadStaffMembers() {
    this.isLoadingStaff = true;
    this.staffLoadError = null;
    
    this.staffService.getAllStaff().subscribe({
      next: (staffProfiles: StaffProfile[]) => {
        this.staffMembers = staffProfiles.map(profile => ({
          id: profile.id,
          name: `${profile.firstName} ${profile.lastName}`,
          email: profile.email,
          profile: profile // Keep full profile if needed
        }));
        this.isLoadingStaff = false;
      },
      error: (err) => {
        console.error('Failed to load staff members:', err);
        this.staffLoadError = 'Failed to load staff members. Please try again.';
        this.isLoadingStaff = false;
        
        // Fallback to mock data if API fails (remove in production)
        this.staffMembers = [
          { id: 1, name: 'John Doe' },
          { id: 2, name: 'Jane Smith' }
        ];
      }
    });
  }

  loadPendingQueries() {
    this.currentTab = 0;

    this.queryService.getPendingQueries().subscribe({
      next: (queries) => {
        this.pendingQueries = queries.map(q => ({ ...q, selectedStaffId: null }));
      },
      error: (err) => {
        console.error('Error loading pending queries:', err);
      }
    });
  }



  assignQuery(queryId: number, staffId: number) {
    if (!staffId) {
      alert('Please select a staff member');
      return;
    }

    this.queryService.assignQueryToStaff(queryId, staffId).subscribe({
      next: () => {
        this.loadPendingQueries();
      },
      error: (err) => {
        console.error('Error assigning query:', err);
      }
    });
  }

  respondToQuery(queryId: number, response: string) {
    if (!response) {
      alert('Please enter a response');
      return;
    }

    this.queryService.respondToQuery(queryId, { response }).subscribe({
      next: () => {
        // Refresh the lists
        this.loadPendingQueries();
      },
      error: (err) => {
        console.error('Error responding to query:', err);
      }
    });
  }

  getTabIndex(tabName: string): number {
  const tabs = ['pending', 'assigned', 'resolved'];
  return tabs.indexOf(tabName);
}

getTabName(index: number): string {
  const tabs = ['pending', 'assigned', 'resolved'];
  return tabs[index];
}
}