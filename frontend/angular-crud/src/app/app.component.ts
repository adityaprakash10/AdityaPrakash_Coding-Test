import { Component } from '@angular/core';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'angular-crud';
  currentUser: any;

  constructor(public authService: AuthService) {
    this.authService.currentUser.subscribe(x => this.currentUser = x);
  }

  logout(): void {
    this.authService.logout();
  }
}