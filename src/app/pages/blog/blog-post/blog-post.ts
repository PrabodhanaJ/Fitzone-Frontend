// // blog-post.ts
// import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
// import { ActivatedRoute, RouterModule } from '@angular/router';
// import { BlogService } from '../../../services/blog.service';
// import { BlogPost, BlogPostCategory } from '../../../models/blog.model';
// import { CommonModule } from '@angular/common';
// import { MatCardModule } from '@angular/material/card';
// import { MatButtonModule } from '@angular/material/button';
// import { MatIconModule } from '@angular/material/icon';
// import { trigger, transition, style, animate } from '@angular/animations';
// import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
// import { MarkdownPipe } from '../../../pipes/markdown.pipe';

// @Component({
//   selector: 'app-blog-post',
//   standalone: true,
//   imports: [
//     CommonModule,
//     MatCardModule,
//     MatButtonModule,
//     MatIconModule,
//     MatProgressSpinnerModule,
//     MarkdownPipe,
//     RouterModule
//   ],
//   templateUrl: './blog-post.html',
//   styleUrl: './blog-post.css',
//   animations: [
//     trigger('fadeIn', [
//       transition(':enter', [
//         style({ opacity: 0 }),
//         animate('500ms ease-out', style({ opacity: 1 }))
//       ])
//     ])
//   ]
// })
// export class BlogPostComponent implements OnInit {
//   blogPost: BlogPost | null = null;
//   isLoading = true;
//   error: string | null = null;
//   relatedPosts: BlogPost[] = [];

//   constructor(
//     private route: ActivatedRoute,
//     private blogService: BlogService,
//      private cdRef: ChangeDetectorRef 
//   ) {}

//   ngOnInit(): void {
//     this.route.params.subscribe(params => {
//       const postId = +params['id'];
//       this.loadBlogPost(postId);
//     });
//   }

//   loadBlogPost(postId: number): void {
//     this.isLoading = true;
//     this.error = null;
    
//     this.blogService.getBlogPostById(postId).subscribe({
//       next: (post) => {
//         this.blogPost = post;
//         this.loadRelatedPosts(post.category);
//       },
//       error: (err) => {
//         this.error = err.message || 'Failed to load blog post';
//         this.isLoading = false;
//       },
//       complete: () => {
//         this.isLoading = false;
//       }
//     });
//   }

//   loadRelatedPosts(category: BlogPostCategory): void {
//     this.blogService.getBlogPostsByCategory(category).subscribe({
//       next: (posts) => {
//         this.relatedPosts = posts
//           .filter(post => post.id !== this.blogPost?.id)
//           .slice(0, 3);
//       },
//       error: (err) => {
//         console.error('Failed to load related posts', err);
//       }
//     });
//   }

//    getImageUrl(filename: string): string {
//     return `http://localhost:8080/uploads/${filename}`;
//   }

// }



import { ChangeDetectorRef, Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { BlogService } from '../../../services/blog.service';
import { BlogPost, BlogPostCategory } from '../../../models/blog.model';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { trigger, transition, style, animate } from '@angular/animations';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MarkdownPipe } from '../../../pipes/markdown.pipe';
import { Subject, takeUntil } from 'rxjs';

@Component({
  selector: 'app-blog-post',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MarkdownPipe,
    RouterModule
  ],
  templateUrl: './blog-post.html',
  styleUrl: './blog-post.css',
  animations: [
    trigger('fadeIn', [
      transition(':enter', [
        style({ opacity: 0 }),
        animate('500ms ease-out', style({ opacity: 1 }))
      ])
    ])
  ]
})
export class BlogPostComponent implements OnInit, OnDestroy {
  blogPost: BlogPost | null = null;
  isLoading = true;
  error: string | null = null;
  relatedPosts: BlogPost[] = [];
  private destroy$ = new Subject<void>();

  constructor(
    private route: ActivatedRoute,
    private blogService: BlogService,
    public cdRef: ChangeDetectorRef
  ) {}

  detectChanges(): void {
  this.cdRef.detectChanges();
}
  ngOnInit(): void {
    this.route.params.pipe(
      takeUntil(this.destroy$)
    ).subscribe(params => {
      const postId = +params['id'];
      this.loadBlogPost(postId);
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  loadBlogPost(postId: number): void {
    this.isLoading = true;
    this.error = null;
    this.blogPost = null;
    this.relatedPosts = [];
    this.cdRef.detectChanges(); // Force change detection before async operation

    this.blogService.getBlogPostById(postId).pipe(
      takeUntil(this.destroy$)
    ).subscribe({
      next: (post) => {
        this.blogPost = post;
        this.cdRef.detectChanges(); // Update view after data arrives
        this.loadRelatedPosts(post.category);
      },
      error: (err) => {
        this.error = err.message || 'Failed to load blog post';
        this.isLoading = false;
        this.cdRef.detectChanges(); // Update view on error
      }
    });
  }

  loadRelatedPosts(category: BlogPostCategory): void {
    this.blogService.getBlogPostsByCategory(category).pipe(
      takeUntil(this.destroy$)
    ).subscribe({
      next: (posts) => {
        this.relatedPosts = posts
          .filter(post => post.id !== this.blogPost?.id)
          .slice(0, 3);
        this.isLoading = false;
        this.cdRef.detectChanges(); // Update view after related posts load
      },
      error: (err) => {
        console.error('Failed to load related posts', err);
        this.isLoading = false;
        this.cdRef.detectChanges(); // Update view even if related posts fail
      }
    });
  }

  getImageUrl(filename: string): string {
    return `http://localhost:8080/uploads/${filename}`;
  }
}