import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  credentials = { username: '', password: '' };
  errorMessage: string = '';

  constructor(private authService: AuthService, private router: Router) {}

  onSubmit(): void {
    this.authService.login(this.credentials).subscribe({
      next: () => {
        // On successful login, navigate to the products page
        this.router.navigate(['/products']);
      },
      error: (err) => {
        this.errorMessage = err.error.message || 'Login failed. Please try again.';
        console.error(err);
      }
    });
  }
}