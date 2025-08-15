import { Component, OnInit } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Trainer } from '../../../../models/trainer.model';
import { TrainerService } from '../../../../services/trainer.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { MatIconModule } from "@angular/material/icon";
import { MatInputModule } from '@angular/material/input';
import { ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { CommonModule } from '@angular/common';
import { MatSelectModule } from '@angular/material/select';
import { MatOptionModule } from '@angular/material/core';
import { MatTableModule } from '@angular/material/table';

@Component({
  standalone: true,
  selector: 'app-trainers-list',
  imports: [
    MatIconModule,
    MatInputModule,
    ReactiveFormsModule,
    CommonModule,
    MatFormFieldModule,
    MatSelectModule,
    MatOptionModule,
    MatIconModule,
    MatTableModule
  ],
  templateUrl: './trainers-list.html',
  styleUrl: './trainers-list.css'
})
export class TrainersList implements OnInit {
  displayedColumns: string[] = ['id', 'image', 'name', 'expertise', 'actions'];
  trainersList$: Observable<Trainer[]> = of([]);

  constructor(
    private trainerService: TrainerService,
    private snackBar: MatSnackBar,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadTrainers();
  }

  addTrainer() {
    this.router.navigate(['/auth/add-trainer']);
  }

  loadTrainers(): void {
    this.trainersList$ = this.trainerService.getAllTrainers();
  }

  editTrainer(id: number): void {
    this.router.navigate(['/auth/edit-trainer', id]);
  }

  deleteTrainer(id: number): void {
    if (confirm('Are you sure you want to delete this trainer?')) {
      this.trainerService.deleteTrainer(id).subscribe({
        next: () => {
          this.showSuccess('Trainer deleted successfully');
          this.loadTrainers();
        },
        error: () => this.showError('Failed to delete trainer')
      });
    }
  }

  private showSuccess(message: string): void {
    this.snackBar.open(message, 'Close', { duration: 3000 });
  }

  private showError(message: string): void {
    this.snackBar.open(message, 'Close', { duration: 3000, panelClass: ['error-snackbar'] });
  }
}