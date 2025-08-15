import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { BlogService } from '../../../services/blog.service';
import { BlogPost, BlogPostCategory } from '../../../models/blog.model';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { trigger, transition, style, animate, stagger, query } from '@angular/animations';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Observable, of } from 'rxjs';
import { catchError, finalize, tap } from 'rxjs/operators';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-blog-category',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './blog-category.html',
  styleUrl: './blog-category.css',
  animations: [
    trigger('listAnimation', [
      transition('* => *', [
        query(':enter', [
          style({ opacity: 0, transform: 'translateY(20px)' }),
          stagger(100, [
            animate('0.3s ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
          ])
        ], { optional: true })
      ])
    ])
  ]
})
export class BlogCategoryComponent implements OnInit {
  category!: BlogPostCategory;
  blogPosts: BlogPost[] = []; // Changed from Observable to direct array
  isLoading = false;
  error: string | null = null;
   
  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private blogService: BlogService,
     private cdRef: ChangeDetectorRef // Add this
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.category = params['category'] as BlogPostCategory;
      this.loadBlogPosts();
    });
  }

  // Update your loadBlogPosts method
loadBlogPosts(): void {
  this.isLoading = true;
  this.error = null;
  this.blogPosts = []; // Clear previous posts

  this.blogService.getBlogPostsByCategory(this.category).pipe(
    finalize(() => {
      this.isLoading = false;
      this.cdRef.detectChanges(); // Explicitly trigger change detection
    })
  ).subscribe({
    next: (posts) => {
      this.blogPosts = posts;
    },
    error: (err) => {
      this.error = 'Failed to load posts. Please try again later.';
      console.error(err);
    }
  });
}

  getImageUrl(filename: string): string {
    return `http://localhost:8080/uploads/${filename}`;
  }


  navigateToPost(postId: number): void {
    this.router.navigate(['/blog/post', postId]);
  }

  
  getCategoryDisplayName(): string {
    return this.category.replace('_', ' ')
      .toLowerCase()
      .split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  }

  handleImageError(event: Event): void {
  const img = event.target as HTMLImageElement;
  // Set a fallback image or hide the image element
  img.style.display = 'none'; // Option 1: Hide the broken image
  // OR
  // img.src = 'assets/images/default-blog-image.jpg'; // Option 2: Use a fallback image
}
 
}