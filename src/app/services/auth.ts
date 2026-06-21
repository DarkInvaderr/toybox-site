import { Injectable } from '@angular/core';
import { User } from '../models/user';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly usersKey = 'toybox_users';
  private readonly currentUserKey = 'toybox_current_user';

  register(user: User): { success: boolean; message: string } {
    const users = this.getUsers();

    const emailExists = users.some(
      existingUser => existingUser.email.toLowerCase() === user.email.toLowerCase()
    );

    if (emailExists) {
      return {
        success: false,
        message: 'Korisnik sa ovom email adresom već postoji.'
      };
    }

    const newUser: User = {
      ...user,
      id: Date.now()
    };

    users.push(newUser);
    localStorage.setItem(this.usersKey, JSON.stringify(users));

    return {
      success: true,
      message: 'Registracija je uspešna. Sada se možete prijaviti.'
    };
  }

  login(email: string, password: string): { success: boolean; message: string } {
    const users = this.getUsers();

    const user = users.find(
      existingUser =>
        existingUser.email.toLowerCase() === email.toLowerCase() &&
        existingUser.password === password
    );

    if (!user) {
      return {
        success: false,
        message: 'Email ili lozinka nisu ispravni.'
      };
    }

    localStorage.setItem(this.currentUserKey, JSON.stringify(user));

    return {
      success: true,
      message: `Uspešno ste prijavljeni, ${user.firstName}.`
    };
  }

  logout(): void {
    localStorage.removeItem(this.currentUserKey);
  }

  getCurrentUser(): User | null {
    const userData = localStorage.getItem(this.currentUserKey);

    if (!userData) {
      return null;
    }

    return JSON.parse(userData) as User;
  }

  isLoggedIn(): boolean {
    return this.getCurrentUser() !== null;
  }

  getUsers(): User[] {
    const usersData = localStorage.getItem(this.usersKey);

    if (!usersData) {
      return [];
    }

    return JSON.parse(usersData) as User[];
  }

  updateCurrentUser(updatedUser: User): void {
    const users = this.getUsers();

    const updatedUsers = users.map(user =>
      user.id === updatedUser.id ? updatedUser : user
    );

    localStorage.setItem(this.usersKey, JSON.stringify(updatedUsers));
    localStorage.setItem(this.currentUserKey, JSON.stringify(updatedUser));
  }
}