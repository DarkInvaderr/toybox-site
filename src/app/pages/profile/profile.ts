import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth';
import { CartService } from '../../services/cart';
import { User } from '../../models/user';
import { Reservation } from '../../models/reservation';


@Component({
  selector: 'app-profile',
  imports: [FormsModule],
  templateUrl: './profile.html',
  styleUrl: './profile.css'
})
export class Profile implements OnInit {
  user: User | null = null;
  purchaseHistory: Reservation[] = [];

  firstName = '';
  lastName = '';
  email = '';
  phone = '';
  address = '';
  favoriteToyTypes = '';
  password = '';

  message = '';
  isSuccess = false;

  constructor(
    private authService: AuthService,
    private cartService: CartService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const currentUser = this.authService.getCurrentUser();

    if (!currentUser) {
      this.router.navigate(['/login']);
      return;
    }

    this.user = currentUser;
    this.firstName = currentUser.firstName;
    this.lastName = currentUser.lastName;
    this.email = currentUser.email;
    this.phone = currentUser.phone;
    this.address = currentUser.address;
    this.favoriteToyTypes = currentUser.favoriteToyTypes.join(', ');
    this.password = currentUser.password;

    this.loadPurchaseHistory();
  }

  loadPurchaseHistory(): void {
    if (!this.user) {
      return;
    }

    this.purchaseHistory = this.cartService
      .getReservationsForUser(this.user.id)
      .filter(
        reservation =>
          reservation.status.trim().toLowerCase() === 'pristiglo'
      );
  }

  saveProfile(): void {
    if (!this.user) {
      return;
    }

    const updatedUser: User = {
      ...this.user,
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

    this.authService.updateCurrentUser(updatedUser);
    this.user = updatedUser;

    this.message = 'Podaci naloga su uspešno sačuvani.';
    this.isSuccess = true;
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}