import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Medico } from '../models/medico.model';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class MedicosApiService {
  // Usar proxy Angular: /api -> http://localhost:8000
  private baseUrl = '/api/medicos/';

  constructor(private http: HttpClient) {}

  list(): Observable<Medico[]> {
    return this.http.get<Medico[]>(this.baseUrl);
  }
}