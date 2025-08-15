import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, catchError, throwError } from 'rxjs';
import { AuthService } from './auth.service';

export interface CustomerProfileDto {
  id: number;
  email: string;
  firstName: string;
  lastName: string;
  phoneNumber: string;
  dateOfBirth: string | null;
  role: string;
  fitnessGoals?: string;
  healthConditions?: string;
  emergencyContact?: string;
}
export interface StaffAdminProfileDto {
  id: number;
  email: string;
  firstName: string;
  lastName: string;
  phoneNumber: string;
  dateOfBirth: string;
  role: 'STAFF' | 'ADMIN';
  hireDate?: string;
  department?: string;
  position?: string;
  adminAccess?: boolean;
  // Add other staff/admin specific fields
}


@Injectable({
  providedIn: 'root'
})
export class ProfileService {
  private apiUrl = 'http://localhost:8080/api';  //profile

  constructor(
    private http: HttpClient,
    private authService: AuthService
  ) { }

  getProfile(): Observable<CustomerProfileDto> {
    const headers = new HttpHeaders(this.authService.getAuthHeader());
    return this.http.get<CustomerProfileDto>(`${this.apiUrl}/customer/profile`, { headers }).pipe(
      catchError(error => {
        console.error('Error fetching profile:', error);
        return throwError(() => new Error('Failed to fetch profile'));
      })
    );
  }

   getStaffAdminProfile(): Observable<StaffAdminProfileDto> {
    const headers = this.authService.getAuthHeader();
    return this.http.get<StaffAdminProfileDto>(`${this.apiUrl}/staff/profile`, { headers });
  }
}