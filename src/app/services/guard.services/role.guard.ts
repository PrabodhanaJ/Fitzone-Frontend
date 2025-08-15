// role.guard.ts
import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, Router, RouterStateSnapshot } from '@angular/router';
import { AuthService } from '../auth.service';

@Injectable({
  providedIn: 'root'
})
export class RoleGuard implements CanActivate {
  constructor(private authService: AuthService, private router: Router) {}

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean {
    // If already on the correct dashboard, allow access
    if (state.url.includes('/dashboard') && this.authService.isAdminOrStaff()) {
      return true;
    }
    if (state.url.includes('/customer-dashboard') && this.authService.isCustomer()) {
      return true;
    }

    // Otherwise redirect
    if (this.authService.isAdminOrStaff()) {
      this.router.navigate(['/account/dashboard']);
      return false;
    } else if (this.authService.isCustomer()) {
      this.router.navigate(['/account/me']);
      return false;
    }
    
    // If no role, redirect to login
    this.router.navigate(['/login']);
    return false;
  }
} 