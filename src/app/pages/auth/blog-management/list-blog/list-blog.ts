import { Component, OnInit } from '@angular/core';
import { Observable, of } from 'rxjs';
import { BlogPost, BlogPostCategory } from '../../../../models/blog.model';
import { BlogService } from '../../../../services/blog.service';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { MatIconModule } from "@angular/material/icon";
import { MatInputModule } from "@angular/material/input";
import { ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatOptionModule } from '@angular/material/core';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-list-blog',
  standalone: true,
  imports: [
    MatIconModule,
    MatInputModule,
    ReactiveFormsModule,
    CommonModule,
    MatFormFieldModule,
    MatSelectModule,
    MatOptionModule,
    MatIconModule,
    MatTableModule,
    MatButtonModule,
    MatCardModule
  ],
  templateUrl: './list-blog.html',
  styleUrl: './list-blog.css'
})
export class ListBlog implements OnInit {
  displayedColumns: string[] = ['id', 'title', 'category', 'createdAt', 'actions'];
  blogList$: Observable<BlogPost[]> = of([]);
  blogCategories = Object.values(BlogPostCategory);
  selectedCategory: BlogPostCategory | 'ALL' = 'ALL';

  constructor(
    private blogService: BlogService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadBlogPosts();
  }

  addBlog() {
    this.router.navigate(['/auth/add-blog']);
  }

  loadBlogPosts(): void {
    if (this.selectedCategory === 'ALL') {
      this.blogList$ = this.blogService.getAllBlogPosts();
    } else {
      this.blogList$ = this.blogService.getBlogPostsByCategory(this.selectedCategory);
    }
  }

  deleteBlog(id: number): void {
    if (confirm('Are you sure you want to delete this blog post?')) {
      this.blogService.deleteBlogPost(id).subscribe({
        next: () => {
          this.showSuccess('Blog post deleted successfully');
          this.loadBlogPosts();
        },
        error: () => this.showError('Failed to delete blog post')
      });
    }
  }

  onCategoryChange(): void {
    this.loadBlogPosts();
  }

  private showSuccess(message: string): void {
    this.snackBar.open(message, 'Close', { duration: 3000 });
  }

  private showError(message: string): void {
    this.snackBar.open(message, 'Close', { duration: 3000, panelClass: ['error-snackbar'] });
  }
}