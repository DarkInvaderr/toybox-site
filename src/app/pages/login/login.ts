import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-login',
  imports: [FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  email = '';
  password = '';

  message = '';
  isSuccess = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  login(): void {
    if (!this.email || !this.password) {
      this.message = 'Unesite email adresu i lozinku.';
      this.isSuccess = false;
      return;
    }

    const result = this.authService.login(this.email, this.password);

    this.message = result.message;
    this.isSuccess = result.success;

    if (result.success) {
      setTimeout(() => {
        this.router.navigate(['/profile']);
      }, 800);
    }
  }
}