import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

interface Medico {
  id: number;
  nombre: string;
  especialidad: string;
}

@Component({
  selector: 'app-medicos-page',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './medicos-page.html',
  styleUrl: './medicos-page.scss',
})
export class MedicosPage implements OnInit {
  loading = true;
  medicos: Medico[] = [];
  error: string | null = null;

  // OJO: con proxy debe ser relativo (NO localhost/127)
  private readonly url = '/api/medicos/';

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    console.log('[MedicosPage] init');

    this.loading = true;
    this.error = null;

    this.http.get<Medico[]>(this.url).subscribe({
      next: (data) => {
        console.log('[MedicosPage] data', data);
        this.medicos = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('[MedicosPage] error', err);
        this.error = 'Error cargando médicos desde /api/medicos/';
        this.loading = false;
      },
    });
  }
}