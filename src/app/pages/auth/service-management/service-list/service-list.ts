import { Component, OnInit } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Service, ServiceCategory } from '../../../../models/service.model';
import { ServiceService } from '../../../../services/services.service';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { MatIconModule } from "@angular/material/icon";
import { MatInputModule } from "@angular/material/input";
import { ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatOptionModule } from '@angular/material/core';
import { MatTableModule } from '@angular/material/table';

@Component({
  selector: 'app-service-list',
  imports: [
    MatIconModule,
    MatInputModule,
    ReactiveFormsModule,
    CommonModule,
    MatFormFieldModule,
    MatSelectModule,
    MatOptionModule,
    MatIconModule,
    MatTableModule
],
  templateUrl: './service-list.html',
  styleUrl: './service-list.css'
})
export class ServiceList implements OnInit {
  displayedColumns: string[] = ['id', 'name', 'category', 'description', 'actions'];
  serviceList$: Observable<Service[]> = of([]);
  serviceCategories = Object.values(ServiceCategory);
  selectedCategory: ServiceCategory | 'ALL' = 'ALL';

  constructor(
    private serviceService: ServiceService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadServices();
  }

  addService() {
    this.router.navigate(['/auth/add-service']);
  }

  loadServices(): void {
    if (this.selectedCategory === 'ALL') {
      this.serviceList$ = this.serviceService.getAllServices();
    } else {
      this.serviceList$ = this.serviceService.getServicesByCategory(this.selectedCategory);
    }
  }

  editService(id: number): void {
    this.router.navigate(['/auth/edit-service', id]);
  }

  deleteService(id: number): void {
    if (confirm('Are you sure you want to delete this service?')) {
      this.serviceService.deleteService(id).subscribe({
        next: () => {
          this.showSuccess('Service deleted successfully');
          this.loadServices();
        },
        error: () => this.showError('Failed to delete service')
      });
    }
  }

  onCategoryChange(): void {
    this.loadServices();
  }

  private showSuccess(message: string): void {
    this.snackBar.open(message, 'Close', { duration: 3000 });
  }

  private showError(message: string): void {
    this.snackBar.open(message, 'Close', { duration: 3000, panelClass: ['error-snackbar'] });
  }
}