import { Component, OnInit } from '@angular/core';
import { MembershipTier } from '../../../../models/membership-tier.model';
import { MembershipService } from '../../../../services/membership';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { Observable, of } from 'rxjs';
import { MatIconModule } from "@angular/material/icon";
import { CommonModule } from '@angular/common';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';


@Component({
  selector: 'app-membership-tier-management',
  imports: [
     CommonModule,
    MatTableModule,
    MatSlideToggleModule,
    MatButtonModule,
    MatIconModule,
    MatSnackBarModule
],
  templateUrl: './membership-tier-management.html',
  styleUrl: './membership-tier-management.css'
})
export class MembershipTierManagement implements OnInit {
  displayedColumns: string[] = ['name', 'subtitle', 'price', 'featured', 'buttonColor', 'features', 'actions'];
  membershipTiers$: Observable<MembershipTier[]> = of([]);

  constructor(
    private membershipService: MembershipService,
    private snackBar: MatSnackBar,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadMembershipTiers();
  }

  addMembershipTier() {
    this.router.navigate(['/auth/add-membership-tier']);
  }

  loadMembershipTiers(): void {
    this.membershipTiers$ = this.membershipService.getMembershipTiers();
  }

  editMembershipTier(id: number): void {
    this.router.navigate(['/auth/edit-membership-tier', id]);
  }

  deleteMembershipTier(id: number): void {
    if (confirm('Are you sure you want to delete this membership tier?')) {
      this.membershipService.deleteMembershipTier(id).subscribe({
        next: () => {
          this.showSuccess('Membership tier deleted successfully');
          this.loadMembershipTiers();
        },
        error: () => this.showError('Failed to delete membership tier')
      });
    }
  }

  toggleFeatured(tier: MembershipTier): void {
    const updatedTier = { ...tier, featured: !tier.featured };
    this.membershipService.updateMembershipTier(tier.id, updatedTier).subscribe({
      next: () => {
        this.showSuccess(`Membership tier ${updatedTier.featured ? 'marked as featured' : 'unmarked as featured'}`);
        this.loadMembershipTiers();
      },
      error: () => this.showError('Failed to update membership tier')
    });
  }

  private showSuccess(message: string): void {
    this.snackBar.open(message, 'Close', { duration: 3000 });
  }

  private showError(message: string): void {
    this.snackBar.open(message, 'Close', { duration: 3000, panelClass: ['error-snackbar'] });
  }
}