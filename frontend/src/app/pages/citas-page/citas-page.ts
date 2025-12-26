import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatCardModule } from '@angular/material/card';

import { Medico } from '../../shared/models/medico.model';
import { Cita } from '../../shared/models/cita.model';

import { MedicosApiService } from '../../shared/services/medicos-api.service';
import { CitasApiService, CitaFilters } from '../../shared/services/citas-api.service';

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

  // Prefill para el formulario desde el calendario
  draft: { medicoId: number | null; fecha: string; hora: string } = { medicoId: null, fecha: '', hora: '' };

  filters: CitaFilters = {
    paciente: '',
    medico: '',
    estado: '',
    especialidad: '',
    fecha_inicio: '',
    fecha_fin: '',
  };

  proximas: Cita[] = [];

  stats:
    | { by_week: Array<{ w: string; total: number }>; by_month: Array<{ m: string; total: number }> }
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

  onPickSlot(ev: { medicoId: number; fecha: string; hora: string }): void {
    this.draft = { medicoId: ev.medicoId, fecha: ev.fecha, hora: ev.hora };
    this.snack.open('Formulario precargado desde el calendario.', 'OK', { duration: 2000 });

    // opcional: subir al inicio para ver el formulario (simple)
    window.scrollTo({ top: 0, behavior: 'smooth' });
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

    this.citasApi.upcoming(24).subscribe({
      next: (data) => (this.proximas = data),
      error: (err) => console.error(err),
    });

    this.citasApi.stats().subscribe({
      next: (s) => (this.stats = s),
      error: (err) => console.error(err),
    });
  }

  onFiltersChange(next: CitaFilters): void {
    this.filters = { ...this.filters, ...next };
    this.refreshAll();
  }

  onCreateCita(payload: { paciente: string; medico: number; fecha_hora: string; estado: Cita['estado'] }): void {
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
        this.error = 'No se pudo crear la cita. Verifica traslape (mismo médico y hora) y vuelve a intentar.';
      },
    });
  }
}