import { Component } from '@angular/core';
import { Profile } from '../../auth/profile/profile';
import { QueryFormComponent } from '../../auth/query/query-form/query-form';
import { AuthService } from '../../../services/auth.service';
import { Router } from '@angular/router';
import { QueryListComponent } from '../../auth/query/quer-list/query-list';
import { 
  trigger, 
  transition, 
  style, 
  animate, 
  state, 
  keyframes 
} from '@angular/animations';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-customer-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    Profile, 
    QueryFormComponent, 
    QueryListComponent,
    MatIconModule
  ],
  templateUrl: './customer-dashboard.html',
  styleUrls: ['./customer-dashboard.css'],
  animations: [
    trigger('fadeIn', [
      transition(':enter', [
        style({ opacity: 0 }),
        animate('500ms ease-out', style({ opacity: 1 }))
      ])
    ]),
    trigger('pulse', [
      state('false', style({ transform: 'scale(1)' })),
      state('true', style({ transform: 'scale(1.05)' })),
      transition('false <=> true', animate('200ms ease-in-out'))
    ]),
    trigger('expandCollapse', [
      state('collapsed', style({ height: '0px', opacity: 0 })),
      state('expanded', style({ height: '*', opacity: 1 })),
      transition('collapsed <=> expanded', animate('300ms ease-in-out'))
    ]),
    trigger('rotateIcon', [
      state('collapsed', style({ transform: 'rotate(0deg)' })),
      state('expanded', style({ transform: 'rotate(180deg)' })),
      transition('collapsed <=> expanded', animate('200ms ease-in-out'))
    ]),
    trigger('slideInUp', [
      transition(':enter', [
        style({ transform: 'translateY(20px)', opacity: 0 }),
        animate('400ms 200ms ease-out', 
          style({ transform: 'translateY(0)', opacity: 1 }))
      ])
    ])
  ]
})
export class CustomerDashboard {
  isHovered = false;
  showQueryList = true;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  onLogout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  toggleQueryList() {
    this.showQueryList = !this.showQueryList;
  }
}