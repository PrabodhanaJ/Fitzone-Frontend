import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { catchError, Observable, throwError } from 'rxjs';
import { MembershipTier } from '../models/membership-tier.model';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class MembershipService {
   private apiUrl = 'http://localhost:8080/api/membership-tiers';

  constructor(private http: HttpClient , private authService: AuthService) { }

  private getAuthHeaders(): HttpHeaders {
    const token = this.authService.getToken();
    if (!token) {
      throw new Error('No authentication token found');
    }
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    });
  }

  getMembershipTiers(): Observable<MembershipTier[]> {
    return this.http.get<MembershipTier[]>(this.apiUrl);
  }

   getMembershipTierById(id: number): Observable<MembershipTier> {
    return this.http.get<MembershipTier>(`${this.apiUrl}/${id}`);
  }

  createMembershipTier(tier: MembershipTier): Observable<MembershipTier> {
    const headers = this.getAuthHeaders();
    return this.http.post<MembershipTier>(this.apiUrl, tier, { headers })
      .pipe(
        catchError(error => {
          console.error('Create membership tier error:', error);
          return throwError(() => new Error(
            error.error?.message || 
            error.message || 
            'Failed to create membership tier'
          ));
        })
      );
  }

  updateMembershipTier(id: number, tier: MembershipTier): Observable<MembershipTier> {
    const headers = this.getAuthHeaders();
    return this.http.put<MembershipTier>(`${this.apiUrl}/${id}`, tier, { headers })
      .pipe(
        catchError(error => {
          console.error('Update membership tier error:', error);
          return throwError(() => new Error(
            error.error?.message || 
            error.message || 
            'Failed to update membership tier'
          ));
        })
      );
  }

  deleteMembershipTier(id: number): Observable<any> {
    const headers = this.getAuthHeaders();
    return this.http.delete(`${this.apiUrl}/${id}`, { headers })
      .pipe(
        catchError(error => {
          console.error('Delete membership tier error:', error);
          return throwError(() => new Error(
            error.error?.message || 
            error.message || 
            'Failed to delete membership tier'
          ));
        })
      );
  }
}