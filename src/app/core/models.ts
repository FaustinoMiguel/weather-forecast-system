export type AuthMode = 'login' | 'register' | 'recover';

export interface User {
  id: number;
  name: string;
  email: string;
  role: string;
}

export interface LocationItem {
  id: number;
  city: string;
  country: string;
  note: string;
}

export interface ForecastDay {
  date: string;
  maxTemp: number;
  minTemp: number;
  precipitation: number;
  windSpeed: number;
}

export interface WeatherResponse {
  location: LocationItem;
  forecast: ForecastDay[];
}

export interface AlertRule {
  id: number;
  metric: string;
  operator: string;
  threshold: number;
  active: boolean;
}

