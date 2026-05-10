import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { AlertRule, LocationItem, User, WeatherResponse } from './models';

interface AuthResponse {
  user: User;
  token?: string;
}

@Injectable({ providedIn: 'root' })
export class ApiService {
  private readonly baseUrl = '/backend/api';

  constructor(private readonly http: HttpClient) {}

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

  saveLocation(location: LocationItem): Observable<LocationItem> {
    return this.http.post<LocationItem>(`${this.baseUrl}/locations.php`, location);
  }

  deleteLocation(id: number): Observable<{ ok: boolean }> {
    return this.http.delete<{ ok: boolean }>(`${this.baseUrl}/locations.php?id=${id}`);
  }

  saveAlert(alert: AlertRule): Observable<AlertRule> {
    return this.http.post<AlertRule>(`${this.baseUrl}/alerts.php`, alert);
  }

  deleteAlert(id: number): Observable<{ ok: boolean }> {
    return this.http.delete<{ ok: boolean }>(`${this.baseUrl}/alerts.php?id=${id}`);
  }
}

