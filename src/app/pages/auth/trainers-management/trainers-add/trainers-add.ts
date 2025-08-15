import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { TrainerService } from '../../../../services/trainer.service';
import { ActivatedRoute, Router } from '@angular/router';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { of, switchMap } from 'rxjs';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-trainers-add',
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
  templateUrl: './trainers-add.html',
  styleUrl: './trainers-add.css'
})
export class TrainersAdd implements OnInit {
  trainerForm: FormGroup;
  isEditMode = false;
  trainerId: number | null = null;
  imagePreview: string | ArrayBuffer | null = null;

  constructor(
    private fb: FormBuilder,
    private trainerService: TrainerService,
    private snackBar: MatSnackBar,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.trainerForm = this.fb.group({
      name: ['', Validators.required],
      imageFile: [null],
      expertise: ['', Validators.required],
      description: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.route.paramMap.pipe(
      switchMap(params => {
        const id = params.get('id');
        if (id) {
          this.isEditMode = true;
          this.trainerId = +id;
          return this.trainerService.getTrainerById(+id);
        } else {
          return of(null);
        }
      })
    ).subscribe(trainer => {
      if (trainer) {
        this.trainerForm.patchValue({
          name: trainer.name,
          expertise: trainer.expertise.join(', '),
          description: trainer.description
        });
        if (trainer.imageUrl) {
          this.imagePreview = `/uploads/${trainer.imageUrl}`;
        }
      }
    });
  }

  onFileChange(event: any): void {
    const file = event.target.files[0];
    if (file) {
      this.trainerForm.patchValue({ imageFile: file });
      this.trainerForm.get('imageFile')?.updateValueAndValidity();

      // File preview
      const reader = new FileReader();
      reader.onload = () => {
        this.imagePreview = reader.result;
      };
      reader.readAsDataURL(file);
    }
  }

  onSubmit(): void {
    if (this.trainerForm.invalid) {
      return;
    }

    const formData = new FormData();
    formData.append('name', this.trainerForm.get('name')?.value);
    formData.append('expertise', this.trainerForm.get('expertise')?.value);
    formData.append('description', this.trainerForm.get('description')?.value);
    
    const imageFile = this.trainerForm.get('imageFile')?.value;
    if (imageFile) {
      formData.append('imageFile', imageFile);
    }

    const trainerObservable = this.isEditMode && this.trainerId
      ? this.trainerService.updateTrainer(this.trainerId, formData)
      : this.trainerService.createTrainer(formData);

    trainerObservable.subscribe({
      next: () => {
        const message = this.isEditMode 
          ? 'Trainer updated successfully' 
          : 'Trainer created successfully';
        this.snackBar.open(message, 'Close', { duration: 3000 });
        this.router.navigate(['/auth/list-trainers']);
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
    this.router.navigate(['/auth/list-trainers']);
  }

}
