import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { QueryService } from '../../../../services/query.service';
import { AuthService } from '../../../../services/auth.service';
import { CommonModule, NgClass } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { MatCardModule } from '@angular/material/card';
import { MatBadgeModule } from '@angular/material/badge';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatIcon } from '@angular/material/icon';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-staff-queries',
  templateUrl: './staff-query.html',
  styleUrl: './staff-query.css',
  imports: [
    CommonModule, // Provides ngClass, ngIf, ngFor
    NgClass,      // Explicitly import NgClass if needed
    FormsModule,   // Needed for ngModel
    MatCardModule,
    MatBadgeModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    MatIcon
  ],
  standalone: true,
})

export class StaffQueriesComponent implements OnInit {
  queries: any[] = [];
  isLoading = true;

  constructor(
    private queryService: QueryService,
    private authService: AuthService,
    private router: Router,
    private snackBar: MatSnackBar
  ) { }

  ngOnInit() {
    if (!this.authService.isAdminOrStaff()) {
      this.router.navigate(['/']);
      return;
    }

    this.loadQueries();
  }

  // loadQueries() {
  //   this.isLoading = true;
  //   const staffId = this.authService.getCurrentUserId();

  //   if (!staffId) {
  //     this.snackBar.open('Unable to determine staff ID', 'Close', { duration: 3000 });
  //     this.isLoading = false;
  //     return;
  //   }

  //   this.queryService.getQueriesByStaff(staffId).subscribe({
  //     next: (queries) => {
  //       this.queries = queries.map(q => ({
  //         ...q,
  //         newResponse: q.response || ''
  //       }));
  //       this.isLoading = false;
  //     },
  //     error: (err) => {
  //       console.error('Error loading queries:', err);
  //       this.snackBar.open('Failed to load queries', 'Close', { duration: 3000 });
  //       this.isLoading = false;
  //     }
  //   });
  // }

   loadQueries() {
    this.isLoading = true;
    
    try {
      const staffId = this.authService.getCurrentUserId();
      
      this.queryService.getQueriesByStaff(staffId).subscribe({
        next: (queries) => {
          this.queries = queries.map(q => ({
            ...q,
            newResponse: q.response || ''
          }));
          this.isLoading = false;
        },
        error: (err) => {
          console.error('Error loading queries:', err);
          this.snackBar.open('Failed to load queries', 'Close', { duration: 3000 });
          this.isLoading = false;
        }
      });
    } catch (error) {
      console.error('Error getting staff ID:', error);
      this.snackBar.open('Authentication error', 'Close', { duration: 3000 });
      this.isLoading = false;
      this.router.navigate(['/login']);
    }
  }

  submitResponse(queryId: number, response: string | undefined) {
    if (!response) {
      this.snackBar.open('Please enter a response', 'Close', { duration: 3000 });
      return;
    }

    this.queryService.respondToQuery(queryId, { response }).subscribe({
      next: () => {
        this.snackBar.open('Response submitted successfully', 'Close', { duration: 3000 });
        this.loadQueries();
      },
      error: (err) => {
        console.error('Error submitting response:', err);
        this.snackBar.open('Failed to submit response', 'Close', { duration: 3000 });
      }
    });
  }
}