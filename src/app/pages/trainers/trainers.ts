import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { animate, style, transition, trigger } from '@angular/animations';
import { Trainer } from '../../models/trainer.model';
import { MatChipsModule } from '@angular/material/chips';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import { TrainerService } from '../../services/trainer.service';
import { Observable, of } from 'rxjs';

@Component({
  selector: 'app-trainers',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule
  ],
  templateUrl: './trainers.html',
  styleUrls: ['./trainers.css'],
  animations: [
    trigger('slideAnimation', [
      transition(':increment', [
        style({ transform: 'translateX(100%)', opacity: 0 }),
        animate('500ms ease-out', style({ transform: 'translateX(0)', opacity: 1 }))
      ]),
      transition(':decrement', [
        style({ transform: 'translateX(-100%)', opacity: 0 }),
        animate('500ms ease-out', style({ transform: 'translateX(0)', opacity: 1 }))
      ])
    ])
  ]
})
export class Trainers implements OnInit {
  trainers: Trainer[] = []; // Changed from Trainer to trainers (lowercase)
  isLoading = true;
  error: string | null = null;
  
  currentIndex = 0;
  animationState = 0;

  constructor(
    private trainerService: TrainerService, 
    private changeDetector: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadTrainers();
  }

  loadTrainers(): void {
    this.isLoading = true;
    this.error = null;

    this.trainerService.getAllTrainers().subscribe({
      next: (trainers) => {
        this.trainers = trainers;
        this.isLoading = false;
        this.changeDetector.detectChanges();
      },
      error: (err) => {
        this.error = err.message || 'Failed to load trainers';
        this.isLoading = false;
      }
    });
  }

  get currentTrainer(): Trainer | null {
    return this.trainers.length > 0 ? this.trainers[this.currentIndex] : null;
  }

  nextTrainer(): void {
    if (this.trainers.length === 0) return;
    this.animationState++;
    this.currentIndex = (this.currentIndex + 1) % this.trainers.length;
  }

  prevTrainer(): void {
    if (this.trainers.length === 0) return;
    this.animationState--;
    this.currentIndex = (this.currentIndex - 1 + this.trainers.length) % this.trainers.length;
  }
}