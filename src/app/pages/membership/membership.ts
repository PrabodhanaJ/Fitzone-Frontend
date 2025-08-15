
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatExpansionModule } from '@angular/material/expansion';
import { MembershipTier } from '../../models/membership-tier.model';
import { MembershipService } from '../../services/membership';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatIconModule } from '@angular/material/icon';


@Component({
  selector: 'app-membership',
  imports: [
    MatCardModule,
    MatButtonModule,
    MatExpansionModule,
    MatProgressSpinnerModule,
    MatIconModule 
  ],
  templateUrl: './membership.html',
  styleUrl: './membership.css'
})
export class Membership implements OnInit{

 membershipTiers: MembershipTier[] = [];
  isLoading = true;
  error: string | null = null;

  constructor(private membershipService: MembershipService, private changeDetector: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.loadMembershipTiers();
  }

  public loadMembershipTiers(): void {
    this.isLoading = true;
    this.error = null;
    
    this.membershipService.getMembershipTiers().subscribe({
      next: (tiers) => {
        this.membershipTiers = tiers;
        this.isLoading = false;
        this.changeDetector.detectChanges(); // Trigger change detection
      },
      error: (err) => {
        this.error = 'Failed to load membership options. Please try again later.';
        this.isLoading = false;
        this.changeDetector.detectChanges(); // Trigger change detection
        console.error('Error loading membership tiers:', err);
      },
      complete: () => {
        this.changeDetector.detectChanges(); // Optional additional change detection
      }
    });
  }
}