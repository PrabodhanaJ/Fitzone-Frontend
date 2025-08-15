import { Component, Inject, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { StaffService, StaffRegistration } from '../../../../services/staff.service';
import { MatInputModule } from '@angular/material/input';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatCardModule } from '@angular/material/card';

import { provideNativeDateAdapter } from '@angular/material/core';
import { catchError, finalize, tap } from 'rxjs/operators';
import { MatProgressSpinnerModule } from "@angular/material/progress-spinner";
import { throwError } from 'rxjs';


@Component({
  selector: 'app-staff-register',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatInputModule,
    MatDatepickerModule,
    MatButtonModule,
    MatCheckboxModule,
    MatCardModule,
    MatProgressSpinnerModule
  ],
  providers: [provideNativeDateAdapter()],
  templateUrl: './staff-register.html',
  styleUrls: ['./staff-register.css']
})
export class StaffRegister implements OnInit {
  staffForm: FormGroup;
  isLoading = false;
  debugId = Math.random().toString(36).substring(2, 8); // Unique ID for debugging

  constructor(
    private fb: FormBuilder,
    private staffService: StaffService,
    private snackBar: MatSnackBar,
    private router: Router,
    private cdRef: ChangeDetectorRef
  ) {
    console.log(`[${this.debugId}] Component initialized`);
    this.staffForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      phoneNumber: ['', Validators.required],
      dateOfBirth: ['', Validators.required],
      hasAdminAccess: [false]
    });
  }

  ngOnInit(): void {
    console.log(`[${this.debugId}] Form initialized`, this.staffForm.value);
  }

  onSubmit(): void {
    console.groupCollapsed(`[${this.debugId}] Form submission started`);
    console.log('Form status:', this.staffForm.status);
    console.log('Form touched:', this.staffForm.touched);
    console.log('Form dirty:', this.staffForm.dirty);
    console.log('Form errors:', this.staffForm.errors);

    if (this.staffForm.valid) {
      console.log('Form is valid - proceeding with submission');
      this.isLoading = true;
      this.cdRef.detectChanges();
      console.log('Loading state set to true');

      const formValue = this.staffForm.value;
      console.log('Raw form values:', JSON.parse(JSON.stringify(formValue)));

      try {
        const staffData: StaffRegistration = {
          ...formValue,
          dateOfBirth: formValue.dateOfBirth?.toISOString()?.split('T')[0] // Safe navigation
        };
        console.log('Processed staff data:', staffData);

        console.log('Making API call to register staff...');
        this.staffService.registerStaff(staffData)
          .pipe(
            tap(response => console.log('API response:', response)),
            catchError(error => {
              console.error('API error:', error);
              return throwError(() => error);
            }),
            finalize(() => {
              console.log('Request completed - cleaning up');
              this.isLoading = false;
              this.cdRef.detectChanges();
            })
          )
          .subscribe({
            next: (response) => {
              console.log('Registration successful - navigating away');
              this.snackBar.open('Staff registered successfully!', 'Close', { 
                duration: 3000,
                panelClass: ['success-snackbar']
              });
              this.router.navigate(['/auth/staff-management'])
                .then(navSuccess => {
                  console.log('Navigation success:', navSuccess);
                })
                .catch(navError => {
                  console.error('Navigation failed:', navError);
                });
            },
            error: (err) => {
              console.error('Registration failed:', err);
              let errorMessage = 'Registration failed';
              if (err?.error?.message) {
                errorMessage = err.error.message;
              } else if (err.message) {
                errorMessage = err.message;
              }
              this.snackBar.open(errorMessage, 'Close', { 
                duration: 5000,
                panelClass: ['error-snackbar']
              });
            }
          });
      } catch (e) {
        console.error('Error preparing staff data:', e);
        this.isLoading = false;
        this.cdRef.detectChanges();
        this.snackBar.open('Error preparing form data', 'Close', { duration: 3000 });
      }
    } else {
      console.warn('Form is invalid - showing validation errors');
      this.staffForm.markAllAsTouched();
      this.cdRef.detectChanges();
      this.snackBar.open('Please fix form errors', 'Close', { duration: 3000 });
    }
    console.groupEnd();
  }

  onCancel(): void {
    console.log(`[${this.debugId}] Cancelling form - navigating away`);
    this.router.navigate(['/auth/staff-management'])
      .then(navSuccess => {
        console.log('Cancel navigation success:', navSuccess);
      })
      .catch(navError => {
        console.error('Cancel navigation failed:', navError);
      });
  }
}