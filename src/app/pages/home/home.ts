import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Toy } from '../../models/toy';
import { ToyService } from '../../services/toy';
import { AuthService } from '../../services/auth';
import { CartService } from '../../services/cart';

@Component({
  selector: 'app-home',
  imports: [FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  toys: Toy[] = [];
  filteredToys: Toy[] = [];
  selectedToy: Toy | null = null;

  searchText = '';
  selectedType = '';
  selectedAge = '';
  selectedTargetGroup = '';

  reservationMessage = '';
  reservationSuccess = false;

  constructor(
    private toyService: ToyService,
    private authService: AuthService,
    private cartService: CartService
  ) {
    this.toys = this.toyService.getToys();
    this.filteredToys = this.toys;
  }

  filterToys(): void {
    this.filteredToys = this.toys.filter(toy => {
      const text = this.searchText.toLowerCase();

      return (
        (
          toy.name.toLowerCase().includes(text) ||
          toy.description.toLowerCase().includes(text) ||
          toy.type.toLowerCase().includes(text) ||
          toy.age.toLowerCase().includes(text) ||
          toy.targetGroup.toLowerCase().includes(text) ||
          toy.productionDate.toLowerCase().includes(text) ||
          toy.price.toString().includes(text) ||
          toy.reviews.join(' ').toLowerCase().includes(text)
        ) &&
        (this.selectedType === '' || toy.type === this.selectedType) &&
        (this.selectedAge === '' || toy.age === this.selectedAge) &&
        (
          this.selectedTargetGroup === '' ||
          toy.targetGroup === this.selectedTargetGroup
        )
      );
    });
  }

  resetFilters(): void {
    this.searchText = '';
    this.selectedType = '';
    this.selectedAge = '';
    this.selectedTargetGroup = '';
    this.filteredToys = this.toys;
  }

  showDetails(toy: Toy): void {
    this.selectedToy = toy;
    this.reservationMessage = '';
  }

  closeDetails(): void {
    this.selectedToy = null;
    this.reservationMessage = '';
  }

  reserveToy(toy: Toy): void {
    const currentUser = this.authService.getCurrentUser();

    if (!currentUser) {
      this.reservationMessage =
        'Morate prvo da se prijavite da biste rezervisali igračku.';
      this.reservationSuccess = false;
      return;
    }

    const result = this.cartService.addReservation(currentUser.id, toy);

    this.reservationMessage = result.message;
    this.reservationSuccess = result.success;
  }
}