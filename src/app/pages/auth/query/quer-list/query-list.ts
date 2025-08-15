import { Component, OnInit } from '@angular/core';

import { Router } from '@angular/router';
import { QueryService } from '../../../../services/query.service';
import { AuthService } from '../../../../services/auth.service';
import { DatePipe, NgClass,  } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from "@angular/material/icon";

@Component({
  selector: 'app-query-list',
  imports: [
    NgClass, DatePipe,
    MatCardModule,
    MatIconModule
],
  templateUrl: './query-list.html',
  styleUrl: './query-list.css',
})


export class QueryListComponent implements OnInit {
  queries: any[] = [];

  constructor(
    private queryService: QueryService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
    if (!this.authService.isLoggedIn()) {
      this.router.navigate(['/login']);
      return;
    }

    this.loadQueries();
  }

  loadQueries() {
    this.queryService.getCustomerQueries().subscribe({
      next: (queries) => {
        this.queries = queries;
      },
      error: (err) => {
        console.error('Error loading queries:', err);
      }
    });
  }

  createNewQuery() {
    this.router.navigate(['/new-query']);
  }
}