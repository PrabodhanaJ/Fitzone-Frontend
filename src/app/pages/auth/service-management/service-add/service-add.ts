import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { ServiceService } from '../../../../services/services.service';
import { Service, ServiceCategory } from '../../../../models/service.model';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable, of } from 'rxjs';
import { switchMap } from 'rxjs/operators';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from "@angular/material/icon";
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-service-add',
  imports: [
    MatInputModule,
    MatFormFieldModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
    MatSnackBarModule,
    ReactiveFormsModule,
    FormsModule,
    CommonModule
],
  templateUrl: './service-add.html',
  styleUrl: './service-add.css'
})
export class ServiceAdd implements OnInit {
  serviceForm: FormGroup;
  serviceCategories = Object.values(ServiceCategory);
  isEditMode = false;
  serviceId: number | null = null;
  imagePreview: string | ArrayBuffer | null = null;

  constructor(
    private fb: FormBuilder,
    private serviceService: ServiceService,
    private snackBar: MatSnackBar,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.serviceForm = this.fb.group({
      name: ['', Validators.required],
      category: ['', Validators.required],
      imageFile: [null],
      description: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.route.paramMap.pipe(
      switchMap(params => {
        const id = params.get('id');
        if (id) {
          this.isEditMode = true;
          this.serviceId = +id;
          return this.serviceService.getServiceById(+id);
        } else {
          return of(null);
        }
      })
    ).subscribe(service => {
      if (service) {
        this.serviceForm.patchValue({
          name: service.name,
          category: service.category,
          description: service.description
        });
        if (service.imageUrl) {
          this.imagePreview = `/uploads/${service.imageUrl}`;
        }
      }
    });
  }

  onFileChange(event: any): void {
    const file = event.target.files[0];
    if (file) {
      this.serviceForm.patchValue({ imageFile: file });
      this.serviceForm.get('imageFile')?.updateValueAndValidity();

      // File preview
      const reader = new FileReader();
      reader.onload = () => {
        this.imagePreview = reader.result;
      };
      reader.readAsDataURL(file);
    }
  }

  onSubmit(): void {
    if (this.serviceForm.invalid) {
      return;
    }

    const formData = new FormData();
    formData.append('name', this.serviceForm.get('name')?.value);
    formData.append('category', this.serviceForm.get('category')?.value);
    formData.append('description', this.serviceForm.get('description')?.value);
    
    const imageFile = this.serviceForm.get('imageFile')?.value;
    if (imageFile) {
      formData.append('imageFile', imageFile);
    }

    const serviceObservable = this.isEditMode && this.serviceId
      ? this.serviceService.updateService(this.serviceId, formData)
      : this.serviceService.createService(formData);

    serviceObservable.subscribe({
      next: () => {
        const message = this.isEditMode 
          ? 'Service updated successfully' 
          : 'Service created successfully';
        this.snackBar.open(message, 'Close', { duration: 3000 });
        this.router.navigate(['/auth/list-services']);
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
    this.router.navigate(['/auth/list-services']);
  }
}