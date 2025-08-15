import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { AuthService } from './auth.service';
import { BlogPost, BlogPostCategory } from '../models/blog.model';

@Injectable({ providedIn: 'root' })
export class BlogService {
    private apiUrl = 'http://localhost:8080/api/blog';

    constructor(private http: HttpClient, private authService: AuthService) { }

    private getAuthHeaders(): HttpHeaders {
        const token = this.authService.getToken();
        if (!token) {
            throw new Error('No authentication token found');
        }
        return new HttpHeaders({
            'Authorization': `Bearer ${token}`
        });
    }

    getAllBlogPosts(): Observable<BlogPost[]> {
        return this.http.get<BlogPost[]>(this.apiUrl);
    }

    getBlogPostsByCategory(category: BlogPostCategory): Observable<BlogPost[]> {
  return this.http.get<BlogPost[]>(
    `${this.apiUrl}/category/${category}`
  ).pipe(
    tap(posts => console.log('Received posts:', posts)), // Debug logging
    catchError(err => {
      console.error('Error loading posts:', err);
      return of([]);
    })
  );
}

    createBlogPost(blogRequest: FormData): Observable<BlogPost> {
        const headers = this.getAuthHeaders();
        // Add Content-Type header as undefined to let browser set it automatically
        headers.set('Content-Type', 'multipart/form-data');
        return this.http.post<BlogPost>(this.apiUrl, blogRequest, {
            headers: headers
        }).pipe(
            catchError(error => {
                console.error('Create blog post error:', error);
                return throwError(() => new Error(
                    error.error?.message ||
                    error.message ||
                    'Failed to create blog post'
                ));
            })
        );
    }

    deleteBlogPost(id: number): Observable<any> {
        const headers = this.getAuthHeaders();
        return this.http.delete(`${this.apiUrl}/${id}`, { headers })
            .pipe(
                catchError(error => {
                    console.error('Delete blog post error:', error);
                    return throwError(() => new Error(
                        error.error?.message ||
                        error.message ||
                        'Failed to delete blog post'
                    ));
                })
            );
    }

    getBlogPostById(id: number): Observable<BlogPost> {
        return this.http.get<BlogPost>(`${this.apiUrl}/${id}`).pipe(
            catchError(error => {
                console.error('Get blog post error:', error);
                return throwError(() => new Error(
                    error.error?.message ||
                    error.message ||
                    'Failed to get blog post'
                ));
            })
        );
    }
}