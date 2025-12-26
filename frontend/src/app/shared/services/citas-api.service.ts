import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Cita } from '../models/cita.model';

export interface CitaFilters {
  paciente?: string;
  medico?: string;
  estado?: string;
  especialidad?: string;
  fecha_inicio?: string; // YYYY-MM-DD o ISO
  fecha_fin?: string;    // YYYY-MM-DD o ISO
}

@Injectable({ providedIn: 'root' })
export class CitasApiService {
  // Usar proxy Angular: /api -> http://localhost:8000
  private baseUrl = '/api/citas/';

  constructor(private http: HttpClient) {}

  list(filters?: CitaFilters): Observable<Cita[]> {
    let params = new HttpParams();
    if (filters) {
      Object.entries(filters).forEach(([k, v]) => {
        if (v !== undefined && v !== null && String(v).trim() !== '') {
          params = params.set(k, String(v));
        }
      });
    }
    return this.http.get<Cita[]>(this.baseUrl, { params });
  }

  create(payload: Partial<Cita>): Observable<Cita> {
    return this.http.post<Cita>(this.baseUrl, payload);
  }

  upcoming(horas = 24): Observable<Cita[]> {
    return this.http.get<Cita[]>(`${this.baseUrl}proximas/`, {
      params: new HttpParams().set('horas', String(horas)),
    });
  }

  stats(): Observable<{ by_week: Array<{ w: string; total: number }>; by_month: Array<{ m: string; total: number }> }> {
    return this.http.get<any>(`${this.baseUrl}stats/`);
  }
}