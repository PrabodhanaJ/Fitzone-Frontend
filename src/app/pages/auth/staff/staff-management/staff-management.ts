import { Component, OnInit } from '@angular/core';
import { StaffService, StaffProfile } from '../../../../services/staff.service';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { Observable, of } from 'rxjs';  

@Component({
  selector: 'app-staff-management',
  imports: [CommonModule, MatTableModule, MatButtonModule, MatIconModule],
  templateUrl: './staff-management.html',
  styleUrl: './staff-management.css'
})
export class StaffManagement implements OnInit{

  displayedColumns: string[] = ['id', 'name', 'email', 'phone', 'hireDate', 'actions'];
  staffList$: Observable<StaffProfile[]>; 

  constructor(
    private staffService: StaffService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar,
    private router: Router
  ) {
    this.staffList$ = of([]);
  }

  ngOnInit(): void {
    this.loadStaff();
  }

  addStaff() {
  console.log('Attempting navigation to /auth/add-staff');
  this.router.navigate(['/auth/add-staff']).then(success => {
    console.log('Navigation success:', success);
  }).catch(err => {
    console.error('Navigation error:', err);
  });
}

   loadStaff(): void {
    this.staffList$ = this.staffService.getAllStaff(); // Assign Observable directly
  }
 

  deleteStaff(id: number): void {
    if (confirm('Are you sure you want to delete this staff member?')) {
      this.staffService.deleteStaff(id).subscribe({
        next: () => {
          this.showSuccess('Staff deleted successfully');
          this.loadStaff();
        },
        error: () => this.showError('Failed to delete staff')
      });
    }
  }

  private showSuccess(message: string): void {
    this.snackBar.open(message, 'Close', { duration: 3000 });
  }

  private showError(message: string): void {
    this.snackBar.open(message, 'Close', { duration: 3000, panelClass: ['error-snackbar'] });
  }

}
