import { Component } from '@angular/core';
import { QueryService } from '../../../../services/query.service';
import { AuthService } from '../../../../services/auth.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-query-form',
  imports: [
    FormsModule, CommonModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule
  ],
  templateUrl: './query-form.html',
  styleUrl: './query-form.css'
})

export class QueryFormComponent {
  query = {
    subject: '',
    message: ''
  };

  constructor(
    private queryService: QueryService,
    private authService: AuthService,
    private router: Router
  ) {}

  onSubmit() {
    if (!this.authService.isLoggedIn()) {
      this.router.navigate(['/login']);
      return;
    }

    this.queryService.submitQuery(this.query).subscribe({
      next: () => {
        alert('Query submitted successfully!');
        this.router.navigate(['/my-queries']);
      },
      error: (err) => {
        console.error('Error submitting query:', err);
        alert('Failed to submit query. Please try again.');
      }
    });
  }
}