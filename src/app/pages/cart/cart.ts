import { Component, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth';
import { CartService } from '../../services/cart';
import { Reservation } from '../../models/reservation';

@Component({
  selector: 'app-cart',
  imports: [RouterLink],
  templateUrl: './cart.html',
  styleUrl: './cart.css'
})
export class Cart implements OnInit {
  reservations: Reservation[] = [];
  totalPrice = 0;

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

    this.loadCart();
  }

  loadCart(): void {
    const currentUser = this.authService.getCurrentUser();

    if (!currentUser) {
      return;
    }

    this.reservations = this.cartService.getReservationsForUser(
      currentUser.id
    );

    this.totalPrice = this.cartService.getTotalPrice(
      currentUser.id
    );
  }

  removeReservation(reservationId: number): void {
    this.cartService.removeReservation(reservationId);
    this.loadCart();
  }

  changeQuantity(reservationId: number, change: number): void {
    this.cartService.changeQuantity(reservationId, change);
    this.loadCart();
  }

  changeStatus(
  reservationId: number,
  status: 'rezervisano' | 'pristiglo' | 'otkazano'
): void {
  this.cartService.updateStatus(reservationId, status);
  this.loadCart();
}
setRating(reservationId: number, rating: number): void {
  this.cartService.setRating(reservationId, rating);
  this.loadCart();
}
isArrived(status: string): boolean {
  return status.trim().toLowerCase() === 'pristiglo';
}
}