import { Injectable } from '@angular/core';
import { Trainer } from '../models/trainer.model';
import { AuthService } from './auth.service';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { catchError, map, Observable, throwError } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class TrainerService {

    private apiUrl = 'http://localhost:8080/api/trainers';
    private baseImageUrl = 'http://localhost:8080/uploads/';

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

  getAllTrainers(): Observable<Trainer[]> {
        return this.http.get<Trainer[]>(this.apiUrl).pipe(
            map(trainers => trainers.map(trainer => ({
                ...trainer,
                imageUrl: this.transformImageUrl(trainer.imageUrl)
            })))
        );
    }

  private transformImageUrl(url: string): string {
        // If the URL is already complete, return it as-is
        if (url.startsWith('http')) {
            return url;
        }
        
        // If it's just a filename, prepend the base URL
        return `${this.baseImageUrl}${url}`;
    }

  getTrainerById(id: number): Observable<Trainer> {
    return this.http.get<Trainer>(`${this.apiUrl}/${id}`);
  }

  createTrainer(trainerData: FormData): Observable<Trainer> {
    const headers = this.getAuthHeaders();
    return this.http.post<Trainer>(this.apiUrl, trainerData, { headers }).pipe(
      catchError(error => {
        console.error('Create trainer error:', error);
        return throwError(() => new Error(
          error.error?.message || 
          error.message || 
          'Failed to create trainer'
        ));
      })
    );
  }

  updateTrainer(id: number, trainerData: FormData): Observable<Trainer> {
    const headers = this.getAuthHeaders();
    return this.http.put<Trainer>(`${this.apiUrl}/${id}`, trainerData, { headers }).pipe(
      catchError(error => {
        console.error('Update trainer error:', error);
        return throwError(() => new Error(
          error.error?.message || 
          error.message || 
          'Failed to update trainer'
        ));
      })
    );
  }

  deleteTrainer(id: number): Observable<any> {
    const headers = this.getAuthHeaders();
    return this.http.delete(`${this.apiUrl}/${id}`, { headers }).pipe(
      catchError(error => {
        console.error('Delete trainer error:', error);
        return throwError(() => new Error(
          error.error?.message || 
          error.message || 
          'Failed to delete trainer'
        ));
      })
    );
  }

}