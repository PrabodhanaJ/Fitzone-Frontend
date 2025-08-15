import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthService } from './auth.service';

interface QueryRequest {
  subject: string;
  message: string;
}

interface QueryResponse {
  response: string;
}

interface QueryDto {
  id: number;
  customerId: number;
  customerName: string;
  subject: string;
  message: string;
  createdAt: string;
  status: string;
  assignedStaffId?: number;
  assignedStaffName?: string;
  response?: string;
  respondedAt?: string;
}

@Injectable({
  providedIn: 'root'
})
export class QueryService {
  private apiUrl = 'http://localhost:8080/api/queries';

  constructor(private http: HttpClient, private authService: AuthService) { }

  submitQuery(request: QueryRequest): Observable<QueryDto> {
    return this.http.post<QueryDto>(this.apiUrl, request, {
      headers: this.authService.getAuthHeader()
    });
  }

  getCustomerQueries(): Observable<QueryDto[]> {
    return this.http.get<QueryDto[]>(`${this.apiUrl}/my-queries`, {
      headers: this.authService.getAuthHeader()
    });
  }

  getPendingQueries(): Observable<QueryDto[]> {
    return this.http.get<QueryDto[]>(`${this.apiUrl}/pending`, {
      headers: this.authService.getAuthHeader()
    });
  }

  assignQueryToStaff(queryId: number, staffId: number): Observable<QueryDto> {
    const headers = this.authService.getAuthHeader();
    return this.http.put<QueryDto>(
      `${this.apiUrl}/${queryId}/assign/${staffId}`,
      {}, // empty body
      { headers }
    );
  }

  getQueriesByStaff(staffId: number): Observable<QueryDto[]> {
  return this.http.get<QueryDto[]>(
    `${this.apiUrl}/staff/${staffId}`,
    { headers: this.authService.getAuthHeader() }
  );
}

  respondToQuery(queryId: number, response: QueryResponse): Observable<QueryDto> {
    return this.http.put<QueryDto>(
      `${this.apiUrl}/${queryId}/respond`,
      response,
      { headers: this.authService.getAuthHeader() }
    );
  }
}