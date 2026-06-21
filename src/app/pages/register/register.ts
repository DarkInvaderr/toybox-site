import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth';
import { User } from '../../models/user';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-register',
  imports: [FormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register {
  firstName = '';
  lastName = '';
  email = '';
  phone = '';
  address = '';
  favoriteToyTypes = '';
  password = '';
  confirmPassword = '';

  message = '';
  isSuccess = false;

  constructor(
  private authService: AuthService,
  private router: Router
) {}

  register(): void {
    if (
      !this.firstName ||
      !this.lastName ||
      !this.email ||
      !this.phone ||
      !this.address ||
      !this.password
    ) {
      this.message = 'Popunite sva obavezna polja.';
      this.isSuccess = false;
      return;
    }

    if (this.password !== this.confirmPassword) {
      this.message = 'Lozinke se ne poklapaju.';
      this.isSuccess = false;
      return;
    }

    const user: User = {
      id: 0,
      firstName: this.firstName,
      lastName: this.lastName,
      email: this.email,
      phone: this.phone,
      address: this.address,
      favoriteToyTypes: this.favoriteToyTypes
        .split(',')
        .map(type => type.trim())
        .filter(type => type !== ''),
      password: this.password
    };

    const result = this.authService.register(user);

    this.message = result.message;
    this.isSuccess = result.success;

    if (result.success) {
  this.firstName = '';
  this.lastName = '';
  this.email = '';
  this.phone = '';
  this.address = '';
  this.favoriteToyTypes = '';
  this.password = '';
  this.confirmPassword = '';

  setTimeout(() => {
    this.router.navigate(['/login']);
  }, 1200);
}
  }
}