import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatCardModule } from '@angular/material/card';

import { Medico } from '../../shared/models/medico.model';
import { Cita } from '../../shared/models/cita.model';

import { MedicosApiService } from '../../shared/services/medicos-api.service';
import { CitasApiService, CitaFilters } from '../../shared/services/citas-api.service';

// Componentes hijos
import { CitaForm } from '../../shared/components/cita-form/cita-form';
import { CitaList } from '../../shared/components/cita-list/cita-list';
import { CitaCalendar } from '../../shared/components/cita-calendar/cita-calendar';

@Component({
  selector: 'app-citas-page',
  standalone: true,
  imports: [CommonModule, MatSnackBarModule, MatCardModule, CitaForm, CitaList, CitaCalendar],
  templateUrl: './citas-page.html',
  styleUrl: './citas-page.scss',
})
export class CitasPage implements OnInit {
  loading = true;
  error: string | null = null;

  medicos: Medico[] = [];
  citas: Cita[] = [];

  // filtros
  filters: CitaFilters = {
    paciente: '',
    medico: '',
    estado: '',
    especialidad: '',
    fecha_inicio: '',
    fecha_fin: '',
  };

  // alerta próximas
  proximas: Cita[] = [];

  // stats
  stats:
    | {
        by_week: Array<{ w: string; total: number }>;
        by_month: Array<{ m: string; total: number }>;
      }
    | null = null;

  constructor(
    private medicosApi: MedicosApiService,
    private citasApi: CitasApiService,
    private snack: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.bootstrap();
  }

  medicoLabel(id: number): string {
    const m = this.medicos.find((x) => x.id === id);
    return m ? `${m.nombre} (${m.especialidad})` : `Médico #${id}`;
  }

  bootstrap(): void {
    this.loading = true;
    this.error = null;

    this.medicosApi.list().subscribe({
      next: (meds) => {
        this.medicos = meds;
        this.refreshAll();
      },
      error: (err) => {
        console.error(err);
        this.error = 'No se pudo cargar el listado de médicos.';
        this.loading = false;
      },
    });
  }

  refreshAll(): void {
    this.loading = true;
    this.error = null;

    // 1) historial con filtros
    this.citasApi.list(this.filters).subscribe({
      next: (data) => {
        this.citas = data;
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.error = 'No se pudo cargar el historial de citas.';
        this.loading = false;
      },
    });

    // 2) próximas (para alerta visual)
    this.citasApi.upcoming(24).subscribe({
      next: (data) => (this.proximas = data),
      error: (err) => console.error(err),
    });

    // 3) stats semana/mes
    this.citasApi.stats().subscribe({
      next: (s) => (this.stats = s),
      error: (err) => console.error(err),
    });
  }

  // eventos desde componentes hijos
  onFiltersChange(next: CitaFilters): void {
    this.filters = { ...this.filters, ...next };
    this.refreshAll();
  }

  onCreateCita(payload: {
    paciente: string;
    medico: number;
    fecha_hora: string;
    estado: Cita['estado'];
  }): void {
    this.citasApi.create(payload).subscribe({
      next: () => {
        this.snack.open('Cita creada correctamente.', 'OK', { duration: 2500 });
        this.refreshAll();
      },
      error: (err) => {
        console.error(err);

        this.snack.open(
          'No se pudo crear la cita (posible traslape: mismo médico y hora).',
          'Cerrar',
          { duration: 4000 }
        );

        this.error =
          'No se pudo crear la cita. Verifica traslape (mismo médico y hora) y vuelve a intentar.';
      },
    });
  }
}