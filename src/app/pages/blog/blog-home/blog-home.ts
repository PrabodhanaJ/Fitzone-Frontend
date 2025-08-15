// blog-home.ts
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { BlogPostCategory } from '../../../models/blog.model';
import { trigger, transition, style, animate } from '@angular/animations';
import { MatCardModule } from '@angular/material/card';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-blog-home',
  standalone: true,
  imports: [MatCardModule, CommonModule, MatButtonModule],
  templateUrl: './blog-home.html',
  styleUrl: './blog-home.css',
  animations: [
    trigger('fadeIn', [
      transition(':enter', [
        style({ opacity: 0 }),
        animate('500ms ease-out', style({ opacity: 1 }))
      ])
    ])
  ]
})
export class BlogHome {
  categories: BlogPostCategory[] = [
    BlogPostCategory.WORKOUT,
    BlogPostCategory.RECIPE,
    BlogPostCategory.SUCCESS_STORY
  ];

  categoryImages: Record<BlogPostCategory, string> = {
    [BlogPostCategory.WORKOUT]: 'assets/images/blog/workout-category.jpg',
    [BlogPostCategory.RECIPE]: 'assets/images/blog/recipe-category.jpg',
    [BlogPostCategory.SUCCESS_STORY]: 'assets/images/blog/success-category.jpg'
  };

  constructor(private router: Router) {}

  navigateToCategory(category: BlogPostCategory): void {
  // Use navigate with proper route array
  this.router.navigate(['/blog', 'category', category]);
}
}