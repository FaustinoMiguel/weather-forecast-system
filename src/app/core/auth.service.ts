import { Injectable, signal } from '@angular/core';
import { User } from './models';

@Injectable({ providedIn: 'root' })
export class AuthService {
  readonly user = signal<User | null>(null);
  readonly token = signal<string>('');

  restore(): void {
    const stored = localStorage.getItem('weather.user');
    const token = localStorage.getItem('weather.token') ?? '';
    this.user.set(stored ? JSON.parse(stored) : null);
    this.token.set(token);
  }

  setUser(user: User, token = ''): void {
    this.user.set(user);
    this.token.set(token);
    localStorage.setItem('weather.user', JSON.stringify(user));
    if (token) {
      localStorage.setItem('weather.token', token);
    } else {
      localStorage.removeItem('weather.token');
    }
  }

  logout(): void {
    this.user.set(null);
    this.token.set('');
    localStorage.removeItem('weather.user');
    localStorage.removeItem('weather.token');
  }
}
