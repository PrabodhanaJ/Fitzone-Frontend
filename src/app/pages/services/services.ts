import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Service, ServiceCategory } from '../../models/service.model';
import { ActivatedRoute } from '@angular/router';
import { ServiceService } from '../../services/services.service';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatCardModule } from "@angular/material/card";
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-services',
  imports: [
    MatProgressSpinnerModule,
    MatCardModule,
    CommonModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './services.html',
  styleUrl: './services.css'
})
export class Services implements OnInit {
  services: Service[] = [];
  category: string = '';
  isLoading: boolean = true;

  // Carousel properties
  currentIndex: number = 0;
  offset: number = 0;
  cardWidth: number = 330; // 300px width + 30px margin

  constructor(
    private route: ActivatedRoute,
    private serviceService: ServiceService,
    private cdRef: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      this.category = params.get('category') || '';
      this.currentIndex = 0;
      this.loadServices();
    });
  }

  loadServices(): void {
    this.isLoading = true;
    this.cdRef.detectChanges(); // Trigger change detection
    if (this.category) {
      const categoryEnum = this.convertToCategoryEnum(this.category);
      this.serviceService.getServicesByCategory(categoryEnum).subscribe({
        next: (services) => {
          this.services = services;
          this.isLoading = false;
          this.cdRef.detectChanges(); // Trigger change detection
          // this.centerCard(0); // Center first card on load
        },
        error: (err) => {
          console.error('Error loading services:', err);
          this.isLoading = false;
          this.cdRef.detectChanges(); // Trigger change detection
        }
      });
    } else {
      this.serviceService.getAllServices().subscribe({
        next: (services) => {
          this.services = services;
          this.isLoading = false;
          this.cdRef.detectChanges(); // Trigger change detection
          // this.centerCard(0); // Center first card on load
        },
        error: (err) => {
          console.error('Error loading services:', err);
          this.isLoading = false;
          this.cdRef.detectChanges(); // Trigger change detection
        }
      });
    }
  }

  centerCard(index: number): void {
    this.currentIndex = index;
    this.offset = (window.innerWidth / 2) - (this.cardWidth / 2) - (index * this.cardWidth);
  }

  private convertToCategoryEnum(category: string): ServiceCategory {
    // Convert URL path to uppercase and replace hyphens with underscores
  const formattedCategory = category.toUpperCase().replace(/-/g, '_');
  
  // Map to ServiceCategory enum
  switch(formattedCategory) {
    case 'STRENGTH_TRAINING': return ServiceCategory.STRENGTH_TRAINING;
    case 'CARDIO': return ServiceCategory.CARDIO;
    case 'YOGA': 
    case 'YOGA_CLASSES': return ServiceCategory.YOGA_CLASSES;
    case 'PERSONAL_TRAINING': return ServiceCategory.PERSONAL_TRAINING;
    case 'NUTRITION_COUNSELING': return ServiceCategory.NUTRITION_COUNSELING;
    default: return ServiceCategory.YOGA_CLASSES;
  }
  }

  getDescriptionParagraphs(description: string): string[] {
    // Split by double newlines to preserve intentional paragraphs
    return description.split(/\n\s*\n/).filter(para => para.trim().length > 0);
  }

  next(): void {
    this.currentIndex = (this.currentIndex + 1) % this.services.length;
  }

  previous(): void {
    this.currentIndex = (this.currentIndex - 1 + this.services.length) % this.services.length;
  }

  goToSlide(index: number): void {
    this.currentIndex = index;
  }

}