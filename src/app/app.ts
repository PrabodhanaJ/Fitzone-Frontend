import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './navbar/navbar';
import { Footer } from './footer/footer';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavbarComponent, Footer],
  template :  `
  <app-navbar />
  <router-outlet></router-outlet>
  <app-footer />
  `,
})
export class App {
  protected title = 'fitzone';
}
