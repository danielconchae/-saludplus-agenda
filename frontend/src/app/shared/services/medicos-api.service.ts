import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Medico } from '../models/medico.model';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class MedicosApiService {
  private baseUrl = 'http://localhost:8000/api/medicos/';

  constructor(private http: HttpClient) {}

  list(): Observable<Medico[]> {
    return this.http.get<Medico[]>(this.baseUrl);
  }
}