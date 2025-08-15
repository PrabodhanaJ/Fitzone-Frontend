import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, tap } from 'rxjs';
import { jwtDecode } from 'jwt-decode';

export interface JwtPayload {
  sub: string;     // email
  userId: number;  // user ID
  roles: string[]; // array of roles
  iat: number;     // issued at
  exp: number;     // expiration
  [key: string]: any;
}

// function jwtDecode<T>(token: string) {
//   throw new Error('Function not implemented.');
// }


@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:8080/api/auth';
  private readonly TOKEN_KEY = 'access_token';
  private readonly ROLE_KEY = 'user_role';

  constructor(private http: HttpClient, private router: Router) {}

//   getCurrentUserId(): number | null {
//   const token = this.getToken();
//   if (!token) return null;
  
//   try {
//     // const decoded: any = jwtDecode(token);
//     // return typeof decoded.userId === 'number' ? decoded.userId : null;
//      const decoded : any = jwtDecode<JwtPayload>(token);
//       return decoded.userId || null;
//   } catch (error) {
//     console.error('Error decoding token:', error);
//     return null;
//   }
// }

   getCurrentUserId(): number {
    const token = this.getToken();
    if (!token) {
      throw new Error('No authentication token found');
    }

    try {
      // Explicitly type the decoded token
      const decoded = jwtDecode<JwtPayload>(token);
      
      if (typeof decoded.userId !== 'number') {
        throw new Error('Invalid user ID in token');
      }
      
      return decoded.userId;
    } catch (error) {
      console.error('Error decoding token:', error);
      throw new Error('Failed to get user ID from token');
    }
  }
   
  login(credentials: { email: string; password: string }): Observable<{ accessToken: string, fullName: string, role: string }> {
    return this.http.post<{ accessToken: string, fullName: string, role: string }>(`${this.apiUrl}/login`, credentials)
      .pipe(
        tap(response => {
          this.setToken(response.accessToken);
          this.setRole(response.role);
        })
      );
  }

  register(userData: any): Observable<{ accessToken: string, fullName: string, role: string }> {
  return this.http.post<{ accessToken: string, fullName: string, role: string }>(
    `${this.apiUrl}/register`, 
    userData
  ).pipe(
    tap(response => {
      this.setToken(response.accessToken);
      this.setRole(response.role);
    })
  );
}

  setToken(token: string): void {
    localStorage.setItem(this.TOKEN_KEY, token);
  }

  getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  clearToken(): void {
    localStorage.removeItem(this.TOKEN_KEY);
  }

  // Add this method to get the authorization header
  getAuthHeader(): { [header: string]: string } {
    return {
      'Authorization': `Bearer ${this.getToken()}`
    };
  }

  private setRole(role: string): void {
    localStorage.setItem(this.ROLE_KEY, role);
  }

  clearRole(): void {
    localStorage.removeItem(this.ROLE_KEY);
  }

  logout(): void {
    this.clearToken();
    this.clearRole();
    this.router.navigate(['/login']);
  }

  isAdminOrStaff(): boolean {
    const role = this.getRole();
    return role === 'ROLE_ADMIN' || role === 'ROLE_STAFF';
  }

  isCustomer(): boolean {
    return this.getRole() === 'ROLE_CUSTOMER';
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  getRole(): string | null {
    // Implement your role retrieval logic
    return localStorage.getItem('user_role');
  }

  isAdmin(): boolean {
  return this.getRole() === 'ROLE_ADMIN';
}

isStaff(): boolean {
  return this.getRole() === 'ROLE_STAFF';
}
}

