import { Injectable } from "@angular/core";
import { CanActivate, Router } from "@angular/router";
import { AuthService } from "../auth.service";

// admin-staff.guard.ts
@Injectable({
  providedIn: 'root'
})
export class AdminStaffGuard implements CanActivate {
  constructor(private authService: AuthService, private router: Router) {}

  canActivate(): boolean {
    if (this.authService.isAdminOrStaff()) {
      return true;
    }
    this.router.navigate(['/login']);
    return false;
  }
}
