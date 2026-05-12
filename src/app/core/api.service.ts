import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { AuthService } from './auth.service';
import { AlertRule, LocationItem, User, WeatherResponse } from './models';

interface AuthResponse {
  user: User;
  token?: string;
}

@Injectable({ providedIn: 'root' })
export class ApiService {
  private readonly baseUrl = '/backend/api';

  constructor(
    private readonly http: HttpClient,
    private readonly auth: AuthService,
  ) {}

  login(email: string, password: string): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.baseUrl}/auth.php?action=login`, { email, password });
  }

  register(payload: { name: string; email: string; password: string; role: string }): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.baseUrl}/auth.php?action=register`, payload);
  }

  recoverPassword(email: string): Observable<{ ok: boolean }> {
    return this.http.post<{ ok: boolean }>(`${this.baseUrl}/auth.php?action=recover`, { email });
  }

  getWeather(city: string): Observable<WeatherResponse> {
    return this.http.get<WeatherResponse>(`${this.baseUrl}/weather.php?city=${encodeURIComponent(city)}`);
  }

  getLocations(): Observable<{ items: LocationItem[] }> {
    return this.http.get<{ items: LocationItem[] }>(`${this.baseUrl}/locations.php`, this.authOptions());
  }

  saveLocation(location: LocationItem): Observable<LocationItem> {
    return this.http.post<LocationItem>(`${this.baseUrl}/locations.php`, location, this.authOptions());
  }

  deleteLocation(id: number): Observable<{ ok: boolean }> {
    return this.http.delete<{ ok: boolean }>(`${this.baseUrl}/locations.php?id=${id}`, this.authOptions());
  }

  getAlerts(): Observable<{ items: AlertRule[] }> {
    return this.http.get<{ items: AlertRule[] }>(`${this.baseUrl}/alerts.php`, this.authOptions());
  }

  saveAlert(alert: AlertRule): Observable<AlertRule> {
    return this.http.post<AlertRule>(`${this.baseUrl}/alerts.php`, alert, this.authOptions());
  }

  deleteAlert(id: number): Observable<{ ok: boolean }> {
    return this.http.delete<{ ok: boolean }>(`${this.baseUrl}/alerts.php?id=${id}`, this.authOptions());
  }

  private authOptions(): { headers?: HttpHeaders } {
    const token = this.auth.token();
    return token ? { headers: new HttpHeaders({ Authorization: `Bearer ${token}` }) } : {};
  }
}
