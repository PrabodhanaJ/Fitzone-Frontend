import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { BlogService } from '../../../../services/blog.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router, ActivatedRoute } from '@angular/router';
import { BlogPost, BlogPostCategory, BlogPostRequest } from '../../../../models/blog.model';
import { switchMap } from 'rxjs/operators';
import { of } from 'rxjs';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatOptionModule } from '@angular/material/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from "@angular/material/icon";

@Component({
  selector: 'app-add-blog',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    CommonModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatOptionModule,
    MatButtonModule,
    MatCardModule,
    MatIconModule
],
  templateUrl: './add-blog.html',
  styleUrl: './add-blog.css'
})
export class AddBlog implements OnInit {
  blogForm: FormGroup;
  blogCategories = Object.values(BlogPostCategory);
  isEditMode = false;
  blogId: number | null = null;
  imagePreview: string | ArrayBuffer | null = null;

  constructor(
    private fb: FormBuilder,
    private blogService: BlogService,
    private snackBar: MatSnackBar,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.blogForm = this.fb.group({
      title: ['', Validators.required],
      category: ['', Validators.required],
      imageFile: [null],
      content: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    // If you want to implement edit functionality later
    // this.route.paramMap.pipe(
    //   switchMap(params => {
    //     const id = params.get('id');
    //     if (id) {
    //       this.isEditMode = true;
    //       this.blogId = +id;
    //       return this.blogService.getBlogPostById(+id);
    //     } else {
    //       return of(null);
    //     }
    //   })
    // ).subscribe(blog => {
    //   if (blog) {
    //     this.blogForm.patchValue({
    //       title: blog.title,
    //       category: blog.category,
    //       content: blog.content
    //     });
    //     if (blog.imageUrl) {
    //       this.imagePreview = `/uploads/${blog.imageUrl}`;
    //     }
    //   }
    // });
  }

  onFileChange(event: any): void {
    const file = event.target.files[0];
    if (file) {
      this.blogForm.patchValue({ imageFile: file });
      this.blogForm.get('imageFile')?.updateValueAndValidity();

      // File preview
      const reader = new FileReader();
      reader.onload = () => {
        this.imagePreview = reader.result;
      };
      reader.readAsDataURL(file);
    }
  }

  onSubmit(): void {
  if (this.blogForm.invalid) {
    return;
  }

  const formData = new FormData();
  formData.append('title', this.blogForm.get('title')?.value);
  formData.append('content', this.blogForm.get('content')?.value);
  formData.append('category', this.blogForm.get('category')?.value);
  
  const imageFile = this.blogForm.get('imageFile')?.value;
  if (imageFile) {
    formData.append('imageFile', imageFile);
  }

  this.blogService.createBlogPost(formData).subscribe({
    next: () => {
      this.snackBar.open('Blog post created successfully', 'Close', { duration: 3000 });
      this.router.navigate(['/auth/list-blog']);
    },
    error: (err) => {
      console.error('Error:', err);
      this.snackBar.open(
        err.message || 'An error occurred', 
        'Close', 
        { duration: 3000, panelClass: ['error-snackbar'] }
      );
    }
  });
}

  onCancel(): void {
    this.router.navigate(['/auth/list-blog']);
  }
}