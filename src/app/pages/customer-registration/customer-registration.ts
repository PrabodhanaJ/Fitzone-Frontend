import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { HttpClient } from '@angular/common/http';
import { MatCardContent, MatCardModule, MatCard } from "@angular/material/card";
import { MatInputModule } from "@angular/material/input";
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { CommonModule, DatePipe } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { formatDate } from '@angular/common';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-customer-registration',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatProgressSpinnerModule,
    MatCardModule
],
  providers: [DatePipe],
  templateUrl: './customer-registration.html',
  styleUrl: './customer-registration.css'
})
export class CustomerRegistration implements OnInit {
  registrationForm!: FormGroup; // Added definite assignment assertion
  errorMessage: string = '';
  isLoading: boolean = false;
  minDate: Date;
  maxDate: Date;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    @Inject(DatePipe) private datePipe: DatePipe // Properly injected DatePipe
  ) {
    // Set min/max dates for date of birth validation (e.g., 18-100 years old)
    const currentYear = new Date().getFullYear();
    this.minDate = new Date(currentYear - 100, 0, 1);
    this.maxDate = new Date(currentYear - 18, 11, 31);
  }

  ngOnInit(): void {
    this.initializeForm();
  }

  initializeForm(): void {
    this.registrationForm = this.fb.group({
      firstName: ['', [Validators.required, Validators.minLength(2)]],
      lastName: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', Validators.required],
      phoneNumber: ['', [Validators.required, Validators.pattern(/^[0-9]{10,15}$/)]],
      dateOfBirth: ['', Validators.required]
    }, { validator: this.passwordMatchValidator });
  }

  passwordMatchValidator(form: FormGroup) {
    const password = form.get('password');
    const confirmPassword = form.get('confirmPassword');
    
    if (password && confirmPassword && password.value !== confirmPassword.value) {
      return { mismatch: true };
    }
    return null;
  }

  onSubmit(): void {
    if (this.registrationForm.invalid) {
      this.markFormGroupTouched(this.registrationForm);
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    // Format the date to yyyy-MM-dd before sending
    const dateOfBirth = this.registrationForm.get('dateOfBirth')?.value;
    const formattedDate = dateOfBirth ? this.datePipe.transform(dateOfBirth, 'yyyy-MM-dd') : null;

    if (!formattedDate) {
      this.errorMessage = 'Invalid date format';
      this.isLoading = false;
      return;
    }

    const formData = {
      ...this.registrationForm.value,
      dateOfBirth: formattedDate
    };

    // Remove confirmPassword as it's not needed in the backend
    delete formData.confirmPassword;

    this.authService.register(formData).subscribe({
      next: (response) => {
        // Auto-logged in after registration, token stored in AuthService
        this.router.navigate(['/profile']); // or your desired route
      },
      error: (err) => {
        this.isLoading = false;
        if (err.status === 409) {
          this.errorMessage = 'Email is already registered.';
        } else if (err.status === 400) {
          this.errorMessage = 'Invalid data. Please check your inputs.';
        } else {
          this.errorMessage = 'Registration failed. Please try again later.';
        }
      },
      complete: () => {
        this.isLoading = false;
      }
    });
  }

  // Helper to mark all fields as touched to show validation messages
  private markFormGroupTouched(formGroup: FormGroup) {
    Object.values(formGroup.controls).forEach(control => {
      control.markAsTouched();

      if (control instanceof FormGroup) {
        this.markFormGroupTouched(control);
      }
    });
  }
}