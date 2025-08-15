// staff.service.ts
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { catchError, Observable, throwError } from 'rxjs';
import { AuthService } from './auth.service';

export interface StaffProfile {
  message: string;
  id: number;
  email: string;
  firstName: string;
  lastName: string;
  phoneNumber: string;
  dateOfBirth: string;
  hireDate: string;
  hasAdminAccess: boolean;
}

export interface StaffRegistration {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phoneNumber: string;
  dateOfBirth: string;
  hasAdminAccess: boolean;
}

@Injectable({ providedIn: 'root' })
export class StaffService {
   private apiUrl = 'http://localhost:8080/api';

  constructor(private http: HttpClient, private authService: AuthService) {}

  getAllStaff(): Observable<StaffProfile[]> {
    // Use the authService to get the token
    const token = this.authService.getToken();
    if (!token) {
      throw new Error('No authentication token found');
    }

    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });

    return this.http.get<StaffProfile[]>(`${this.apiUrl}/staff/admin/list-staff`, { headers });
  }

  registerStaff(staff: StaffRegistration): Observable<StaffProfile> {
    const token = this.authService.getToken();
    if (!token) {
      return throwError(() => new Error('No authentication token found'));
    }

    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    });

    // Convert date to ISO string format if needed
    const staffData = {
      ...staff,
      dateOfBirth: new Date(staff.dateOfBirth).toISOString()
    };

    return this.http.post<StaffProfile>(
      `${this.apiUrl}/staff/admin/add-staff`,
      staffData,
      { headers }
    ).pipe(
      catchError(error => {
        console.error('Registration error:', error);
        return throwError(() => new Error(
          error.error?.message || 
          error.message || 
          'Failed to register staff member'
        ));
      })
    );
  }


  deleteStaff(id: number): Observable<any> {
    const token = this.authService.getToken();
    if (!token) {
      return throwError(() => new Error('No authentication token found'));
    }

    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });

    return this.http.delete(
      `${this.apiUrl}/staff/admin/delete-staff/${id}`,
      { headers }
    );
  }
}