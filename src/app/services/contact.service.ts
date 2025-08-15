// contact.service.ts
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { catchError, Observable, throwError } from 'rxjs';
import { AuthService } from './auth.service';

// For creating new questions (no id needed)
export interface NewContactQuestion {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  question: string;
  submissionDate: string;
}

// For existing questions (includes id)
export interface ContactQuestion extends NewContactQuestion {
  id: number;
}

const httpOptions = {
  headers: new HttpHeaders({
    'Content-Type': 'application/json'
  })
};

@Injectable({
  providedIn: 'root'
})
export class ContactService {

  private apiUrl = 'http://localhost:8080/api/contact';

  constructor(private http: HttpClient, private authService: AuthService) { }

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

  submitContactForm(formData: NewContactQuestion): Observable<any> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json'
    });

    return this.http.post(this.apiUrl, formData, { headers }).pipe(
      catchError(error => {
        console.error('Submit contact form error:', error);
        return throwError(() => new Error(
          error.error?.message || 
          error.message || 
          'Failed to submit contact form'
        ));
      })
    );
  }

  getContactQuestions(): Observable<ContactQuestion[]> {
    const headers = this.getAuthHeaders();
    return this.http.get<ContactQuestion[]>(this.apiUrl, { headers }).pipe(
      catchError(error => {
        console.error('Get contact questions error:', error);
        return throwError(() => new Error(
          error.error?.message || 
          error.message || 
          'Failed to get contact questions'
        ));
      })
    );
  }

  deleteContactQuestion(id: number): Observable<any> {
    const headers = this.getAuthHeaders();
    return this.http.delete(`${this.apiUrl}/${id}`, { headers }).pipe(
      catchError(error => {
        console.error('Delete contact question error:', error);
        return throwError(() => new Error(
          error.error?.message || 
          error.message || 
          'Failed to delete contact question'
        ));
      })
    );
  }
}