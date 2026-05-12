import { CommonModule } from '@angular/common';
import { Component, OnInit, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ApiService } from './core/api.service';
import { AuthService } from './core/auth.service';
import { I18nService, Lang } from './core/i18n.service';
import { ThemeService } from './core/theme.service';
import { AlertRule, AuthMode, ForecastDay, LocationItem, User } from './core/models';
import { EmptyStateComponent } from './shared/empty-state.component';
import { StatCardComponent } from './shared/stat-card.component';

@Component({
  selector: 'app-root',
  imports: [CommonModule, FormsModule, EmptyStateComponent, StatCardComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  authMode = signal<AuthMode>('login');
  loading = signal(false);
  message = signal('');
  selectedTab = signal<'dashboard' | 'locations' | 'alerts' | 'account'>('dashboard');
  city = signal('Luanda');
  forecast = signal<ForecastDay[]>([]);
  currentLocation = signal<LocationItem | null>(null);
  locations = signal<LocationItem[]>([]);
  alerts = signal<AlertRule[]>([]);

  authForm = {
    name: '',
    email: 'demo@isptec.co.ao',
    password: '123456',
    role: 'student',
  };

  locationForm = {
    id: 0,
    city: '',
    country: '',
    note: '',
  };

  alertForm = {
    id: 0,
    metric: 'temperature',
    operator: '>',
    threshold: 30,
    active: true,
  };

  user = computed(() => this.auth.user());
  lang = computed(() => this.i18n.lang());
  theme = computed(() => this.themeService.theme());
  isAdmin = computed(() => this.user()?.role === 'admin');
  averageTemp = computed(() => {
    const days = this.forecast();
    if (!days.length) return 0;
    return Math.round(days.reduce((sum, day) => sum + day.maxTemp, 0) / days.length);
  });

  constructor(
    private readonly api: ApiService,
    public readonly auth: AuthService,
    public readonly i18n: I18nService,
    public readonly themeService: ThemeService,
  ) {}

  ngOnInit(): void {
    this.auth.restore();
    this.themeService.apply();
    this.loadLocalCollections();
    if (this.user()) {
      this.loadServerCollections();
    }
    this.searchWeather();
  }

  t(key: string): string {
    return this.i18n.t(key);
  }

  setLang(lang: Lang): void {
    this.i18n.setLang(lang);
  }

  toggleTheme(): void {
    this.themeService.toggle();
  }

  submitAuth(): void {
    this.loading.set(true);
    this.message.set('');

    const finish = (user?: User, text?: string, token = '') => {
      if (user) {
        this.auth.setUser(user, token);
        this.selectedTab.set('dashboard');
        this.loadServerCollections();
      }
      this.message.set(text ?? this.t('authOk'));
      this.loading.set(false);
    };

    if (this.authMode() === 'recover') {
      this.api.recoverPassword(this.authForm.email).subscribe({
        next: () => finish(undefined, this.t('recoverOk')),
        error: () => finish(undefined, this.t('recoverDemo')),
      });
      return;
    }

    const request =
      this.authMode() === 'register'
        ? this.api.register(this.authForm)
        : this.api.login(this.authForm.email, this.authForm.password);

    request.subscribe({
      next: (response) => finish(response.user, undefined, response.token),
      error: () =>
        finish({
          id: 1,
          name: this.authForm.name || 'Estudante ISPTEC',
          email: this.authForm.email,
          role: this.authForm.role,
        }),
    });
  }

  logout(): void {
    this.auth.logout();
    this.message.set(this.t('loggedOut'));
  }

  searchWeather(): void {
    const city = this.city().trim();
    if (!city) return;

    this.loading.set(true);
    this.api.getWeather(city).subscribe({
      next: (weather) => {
        this.currentLocation.set(weather.location);
        this.forecast.set(weather.forecast);
        this.loading.set(false);
      },
      error: () => {
        this.forecast.set(this.demoForecast());
        this.currentLocation.set({ id: 0, city, country: 'AO', note: 'Demo offline' });
        this.loading.set(false);
        this.message.set(this.t('offlineWeather'));
      },
    });
  }

  saveLocation(): void {
    const current = this.currentLocation();
    const city = this.locationForm.city || current?.city || this.city();
    const country = this.locationForm.country || current?.country || 'AO';
    const note = this.locationForm.note || this.t('trackedCity');
    const item: LocationItem = {
      id: this.locationForm.id || Date.now(),
      city,
      country,
      note,
    };

    const next = this.locationForm.id
      ? this.locations().map((location) => (location.id === item.id ? item : location))
      : [item, ...this.locations()];

    this.locations.set(next);
    this.persistLocalCollections();
    this.locationForm = { id: 0, city: '', country: '', note: '' };
    this.api.saveLocation(item).subscribe({ error: () => undefined });
  }

  editLocation(item: LocationItem): void {
    this.locationForm = { ...item };
    this.selectedTab.set('locations');
  }

  removeLocation(id: number): void {
    this.locations.set(this.locations().filter((item) => item.id !== id));
    this.persistLocalCollections();
    this.api.deleteLocation(id).subscribe({ error: () => undefined });
  }

  selectLocation(item: LocationItem): void {
    this.city.set(item.city);
    this.selectedTab.set('dashboard');
    this.searchWeather();
  }

  saveAlert(): void {
    const alert: AlertRule = {
      id: this.alertForm.id || Date.now(),
      metric: this.alertForm.metric,
      operator: this.alertForm.operator,
      threshold: Number(this.alertForm.threshold),
      active: this.alertForm.active,
    };

    const next = this.alertForm.id
      ? this.alerts().map((item) => (item.id === alert.id ? alert : item))
      : [alert, ...this.alerts()];

    this.alerts.set(next);
    this.persistLocalCollections();
    this.alertForm = { id: 0, metric: 'temperature', operator: '>', threshold: 30, active: true };
    this.api.saveAlert(alert).subscribe({ error: () => undefined });
  }

  editAlert(alert: AlertRule): void {
    this.alertForm = { ...alert };
    this.selectedTab.set('alerts');
  }

  removeAlert(id: number): void {
    this.alerts.set(this.alerts().filter((alert) => alert.id !== id));
    this.persistLocalCollections();
    this.api.deleteAlert(id).subscribe({ error: () => undefined });
  }

  exportCsv(): void {
    const rows = [
      ['date', 'max_temp', 'min_temp', 'precipitation', 'wind'],
      ...this.forecast().map((day) => [
        day.date,
        String(day.maxTemp),
        String(day.minTemp),
        String(day.precipitation),
        String(day.windSpeed),
      ]),
    ];
    this.download(`previsao-${this.city().toLowerCase()}.csv`, rows.map((row) => row.join(',')).join('\n'));
  }

  exportReport(): void {
    const location = this.currentLocation();
    const text = [
      'Sistema de Previsao do Tempo',
      `Cidade: ${location?.city ?? this.city()}`,
      `Utilizador: ${this.user()?.name ?? 'Visitante'}`,
      `Temperatura media maxima: ${this.averageTemp()} C`,
      `Localizacoes guardadas: ${this.locations().length}`,
      `Alertas configurados: ${this.alerts().length}`,
    ].join('\n');
    this.download('relatorio-tempo.txt', text);
  }

  private loadLocalCollections(): void {
    this.locations.set(JSON.parse(localStorage.getItem('weather.locations') ?? '[]'));
    this.alerts.set(JSON.parse(localStorage.getItem('weather.alerts') ?? '[]'));
  }

  private loadServerCollections(): void {
    this.api.getLocations().subscribe({
      next: (response) => {
        this.locations.set(response.items);
        this.persistLocalCollections();
      },
      error: () => undefined,
    });

    this.api.getAlerts().subscribe({
      next: (response) => {
        this.alerts.set(response.items);
        this.persistLocalCollections();
      },
      error: () => undefined,
    });
  }

  private persistLocalCollections(): void {
    localStorage.setItem('weather.locations', JSON.stringify(this.locations()));
    localStorage.setItem('weather.alerts', JSON.stringify(this.alerts()));
  }

  private download(fileName: string, content: string): void {
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    link.click();
    URL.revokeObjectURL(url);
  }

  private demoForecast(): ForecastDay[] {
    const today = new Date();
    return Array.from({ length: 7 }).map((_, index) => {
      const date = new Date(today);
      date.setDate(today.getDate() + index);
      return {
        date: date.toISOString().slice(0, 10),
        maxTemp: 28 + (index % 4),
        minTemp: 21 + (index % 3),
        precipitation: index % 2 ? 2.4 : 0.4,
        windSpeed: 10 + index,
      };
    });
  }
}
