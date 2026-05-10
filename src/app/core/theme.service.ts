import { Injectable, signal } from '@angular/core';

export type Theme = 'light' | 'dark';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  readonly theme = signal<Theme>((localStorage.getItem('weather.theme') as Theme) || 'light');

  apply(): void {
    document.documentElement.dataset['theme'] = this.theme();
  }

  toggle(): void {
    this.theme.set(this.theme() === 'light' ? 'dark' : 'light');
    localStorage.setItem('weather.theme', this.theme());
    this.apply();
  }
}

