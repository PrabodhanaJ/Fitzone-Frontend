import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MembershipService } from '../../../../services/membership';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatInputModule } from "@angular/material/input";
import { MatSelectModule } from "@angular/material/select";
import { MatIconModule } from "@angular/material/icon";
import { MatSlideToggle } from "@angular/material/slide-toggle";
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-membership-tier-form',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatInputModule,
    MatSelectModule,
    MatIconModule,
    MatSlideToggle
],
  templateUrl: './membership-tier-form.html',
  styleUrl: './membership-tier-form.css'
})
export class MembershipTierForm implements OnInit {
  tierForm: FormGroup;
  isEditMode = false;
  tierId?: number;

  buttonColors = [
    { value: 'primary', viewValue: 'Primary' },
    { value: 'accent', viewValue: 'Accent' },
    { value: 'warn', viewValue: 'Warn' }
  ];

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private membershipService: MembershipService,
    private snackBar: MatSnackBar
  ) {
    this.tierForm = this.fb.group({
      name: ['', Validators.required],
      subtitle: ['', Validators.required],
      price: [0, [Validators.required, Validators.min(0)]],
      featured: [false],
      buttonColor: ['primary', Validators.required],
      features: this.fb.array([this.fb.control('', Validators.required)])
    });
  }

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      if (params['id']) {
        this.isEditMode = true;
        this.tierId = +params['id'];
        this.loadMembershipTier(this.tierId);
      }
    });
  }

  loadMembershipTier(id: number): void {
    this.membershipService.getMembershipTierById(id).subscribe(tier => {
      this.tierForm.patchValue({
        name: tier.name,
        subtitle: tier.subtitle,
        price: tier.price,
        featured: tier.featured,
        buttonColor: tier.buttonColor
      });
      // Clear existing features
      while (this.features.length) {
        this.features.removeAt(0);
      }
      // Add features from the tier
      tier.features.forEach(feature => {
        this.features.push(this.fb.control(feature, Validators.required));
      });
    });
  }

  get features() {
    return this.tierForm.get('features') as any;
  }

  addFeature(): void {
    this.features.push(this.fb.control('', Validators.required));
  }

  removeFeature(index: number): void {
    this.features.removeAt(index);
  }

  onSubmit(): void {
    if (this.tierForm.valid) {
      const tierData = this.tierForm.value;
      tierData.features = tierData.features.filter((f: string) => f.trim() !== '');

      if (this.isEditMode && this.tierId) {
        this.membershipService.updateMembershipTier(this.tierId, tierData).subscribe({
          next: () => {
            this.snackBar.open('Membership tier updated successfully', 'Close', { duration: 3000 });
            this.router.navigate(['/auth/list-membership']);
          },
          error: (err) => {
            this.snackBar.open(err.message || 'Failed to update membership tier', 'Close', { duration: 3000, panelClass: ['error-snackbar'] });
          }
        });
      } else {
        this.membershipService.createMembershipTier(tierData).subscribe({
          next: () => {
            this.snackBar.open('Membership tier created successfully', 'Close', { duration: 3000 });
            this.router.navigate(['/auth/list-membership']);
          },
          error: (err) => {
            this.snackBar.open(err.message || 'Failed to create membership tier', 'Close', { duration: 3000, panelClass: ['error-snackbar'] });
          }
        });
      }
    }
  }
  navigateToList() {
  this.router.navigate(['/auth/list-membership']);
}
}