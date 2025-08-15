import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { AuthService } from './auth.service';
import { Service, ServiceCategory, ServiceRequest } from '../models/service.model';

@Injectable({ providedIn: 'root' })
export class ServiceService {
  private apiUrl = 'http://localhost:8080/api/services';

  constructor(private http: HttpClient, private authService: AuthService) {}

  private getAuthHeaders(): HttpHeaders {
    const token = this.authService.getToken();
    if (!token) {
      throw new Error('No authentication token found');
    }
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
  }

  getAllServices(): Observable<Service[]> {
    return this.http.get<Service[]>(this.apiUrl);
  }

  getServicesByCategory(category: ServiceCategory): Observable<Service[]> {
    return this.http.get<Service[]>(`${this.apiUrl}/category/${category}`);
  }

  getServiceById(id: number): Observable<Service> {
    return this.http.get<Service>(`${this.apiUrl}/${id}`);
  }

  createService(serviceRequest: FormData): Observable<Service> {
    const headers = this.getAuthHeaders();
    return this.http.post<Service>(this.apiUrl, serviceRequest, { headers })
      .pipe(
        catchError(error => {
          console.error('Create service error:', error);
          return throwError(() => new Error(
            error.error?.message || 
            error.message || 
            'Failed to create service'
          ));
        })
      );
  }

  updateService(id: number, serviceRequest: FormData): Observable<Service> {
    const headers = this.getAuthHeaders();
    return this.http.put<Service>(`${this.apiUrl}/${id}`, serviceRequest, { headers })
      .pipe(
        catchError(error => {
          console.error('Update service error:', error);
          return throwError(() => new Error(
            error.error?.message || 
            error.message || 
            'Failed to update service'
          ));
        })
      );
  }

  deleteService(id: number): Observable<any> {
    const headers = this.getAuthHeaders();
    return this.http.delete(`${this.apiUrl}/${id}`, { headers })
      .pipe(
        catchError(error => {
          console.error('Delete service error:', error);
          return throwError(() => new Error(
            error.error?.message || 
            error.message || 
            'Failed to delete service'
          ));
        })
      );
  }

}