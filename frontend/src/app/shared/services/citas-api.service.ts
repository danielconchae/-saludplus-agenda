import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Cita } from '../models/cita.model';

@Injectable({ providedIn: 'root' })
export class CitasApiService {
  private baseUrl = 'http://127.0.0.1:8000/api/citas/';

  constructor(private http: HttpClient) {}

  list(filters?: {
    paciente?: string;
    medico?: string;
    estado?: string;
    especialidad?: string;
    fecha_inicio?: string;
    fecha_fin?: string;
  }): Observable<Cita[]> {
    let params = new HttpParams();
    if (filters) {
      Object.entries(filters).forEach(([k, v]) => {
        if (v) params = params.set(k, v);
      });
    }
    return this.http.get<Cita[]>(this.baseUrl, { params });
  }

  create(payload: Partial<Cita>): Observable<Cita> {
    return this.http.post<Cita>(this.baseUrl, payload);
  }

  upcoming(horas = 24): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}proximas/`, {
      params: new HttpParams().set('horas', String(horas)),
    });
  }

  stats(): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}stats/`);
  }
}