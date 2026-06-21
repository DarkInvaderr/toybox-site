import { Injectable } from '@angular/core';
import { Reservation } from '../models/reservation';
import { Toy } from '../models/toy';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private readonly reservationsKey = 'toybox_reservations';

  getReservations(): Reservation[] {
    const data = localStorage.getItem(this.reservationsKey);

    if (!data) {
      return [];
    }

    return JSON.parse(data) as Reservation[];
  }

  getReservationsForUser(userId: number): Reservation[] {
    return this.getReservations().filter(
      reservation => reservation.userId === userId
    );
  }

  addReservation(userId: number, toy: Toy): {
    success: boolean;
    message: string;
  } {
    const reservations = this.getReservations();

    const existingReservation = reservations.find(
      reservation =>
        reservation.userId === userId &&
        reservation.toy.id === toy.id &&
        reservation.status !== 'otkazano'
    );

    if (existingReservation) {
      existingReservation.quantity += 1;

      localStorage.setItem(
        this.reservationsKey,
        JSON.stringify(reservations)
      );

      return {
        success: true,
        message: 'Količina igračke u korpi je povećana.'
      };
    }

    const newReservation: Reservation = {
      id: Date.now(),
      userId,
      toy,
      status: 'rezervisano',
      reservedAt: new Date().toLocaleDateString('sr-RS'),
      quantity: 1
    };

    reservations.push(newReservation);

    localStorage.setItem(
      this.reservationsKey,
      JSON.stringify(reservations)
    );

    return {
      success: true,
      message: 'Igračka je uspešno dodata u korpu.'
    };
  }
changeQuantity(reservationId: number, change: number): void {
  const reservations = this.getReservations();

  const reservation = reservations.find(
    item => item.id === reservationId
  );

  if (!reservation) {
    return;
  }

  reservation.quantity = (reservation.quantity ?? 1) + change;

  if (reservation.quantity <= 0) {
    const updatedReservations = reservations.filter(
      item => item.id !== reservationId
    );

    localStorage.setItem(
      this.reservationsKey,
      JSON.stringify(updatedReservations)
    );
    return;
  }

  localStorage.setItem(
    this.reservationsKey,
    JSON.stringify(reservations)
  );
}
updateStatus(
  reservationId: number,
  status: 'rezervisano' | 'pristiglo' | 'otkazano'
): void {
  const reservations = this.getReservations();

  const reservation = reservations.find(
    item => item.id === reservationId
  );

  if (!reservation) {
    return;
  }

  reservation.status = status;

  localStorage.setItem(
    this.reservationsKey,
    JSON.stringify(reservations)
  );
}
setRating(reservationId: number, rating: number): void {
  const reservations = this.getReservations();

  const reservation = reservations.find(
    item => item.id === reservationId
  );

  if (!reservation) {
    return;
  }

  reservation.rating = rating;

  localStorage.setItem(
    this.reservationsKey,
    JSON.stringify(reservations)
  );
}
  getTotalPrice(userId: number): number {
    return this.getReservationsForUser(userId)
      .filter(reservation => reservation.status !== 'otkazano')
      .reduce(
        (total, reservation) =>
          total + reservation.toy.price * reservation.quantity,
        0
      );
  }

  removeReservation(reservationId: number): void {
    const reservations = this.getReservations().filter(
      reservation => reservation.id !== reservationId
    );

    localStorage.setItem(
      this.reservationsKey,
      JSON.stringify(reservations)
    );
  }
}