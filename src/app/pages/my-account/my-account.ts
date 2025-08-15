import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { Router, RouterModule } from '@angular/router';

// @Component({
//   selector: 'app-my-account',
//   imports: [],
//   templateUrl: './my-account.html',
//   styleUrl: './my-account.css'
// })
// export class MyAccount {

// }

@Component({
  template: '<router-outlet></router-outlet>',
  imports: [RouterModule]
})
export class MyAccount implements OnInit {
  constructor(private authService: AuthService, private router: Router) {}

 ngOnInit() {
    // Redirect based on role if directly accessing /account
    if (this.router.url === '/account') {
      if (this.authService.isAdminOrStaff()) {
        this.router.navigate(['/account/dashboard']);
      } else if (this.authService.isCustomer()) {
        this.router.navigate(['/account/customer-dashboard']);
      } else {
        this.authService.logout();
      }
    }
  }
}