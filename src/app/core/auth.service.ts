import { Injectable, signal } from '@angular/core';
import { User } from './models';

@Injectable({ providedIn: 'root' })
export class AuthService {
  readonly user = signal<User | null>(null);

  restore(): void {
    const stored = localStorage.getItem('weather.user');
    this.user.set(stored ? JSON.parse(stored) : null);
  }

  setUser(user: User): void {
    this.user.set(user);
    localStorage.setItem('weather.user', JSON.stringify(user));
  }

  logout(): void {
    this.user.set(null);
    localStorage.removeItem('weather.user');
  }
}

