import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';

import { Medico } from '../../models/medico.model';
import { EstadoCita } from '../../models/cita.model';

@Component({
  selector: 'app-cita-form',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
  ],
  templateUrl: './cita-form.html',
  styleUrl: './cita-form.scss',
})
export class CitaForm implements OnChanges {
  @Input() medicos: Medico[] = [];

  // Prefill desde calendario
  @Input() prefillMedicoId: number | null = null;
  @Input() prefillFecha: string = '';
  @Input() prefillHora: string = '';

  @Output() createCita = new EventEmitter<{ paciente: string; medico: number; fecha_hora: string; estado: EstadoCita }>();

  paciente = '';
  medicoId: number | null = null;
  fecha = '';
  hora = '';
  estado: EstadoCita = 'CONFIRMADA';

  estados: EstadoCita[] = ['CONFIRMADA', 'REALIZADA', 'CANCELADA'];

  ngOnChanges(changes: SimpleChanges): void {
    const changedPrefill =
      'prefillMedicoId' in changes || 'prefillFecha' in changes || 'prefillHora' in changes;

    if (changedPrefill) {
      // Aplicamos prefill SIEMPRE que venga (mejor UX para “agendar desde calendario”)
      if (this.prefillMedicoId !== null) this.medicoId = this.prefillMedicoId;
      if (this.prefillFecha) this.fecha = this.prefillFecha;
      if (this.prefillHora) this.hora = this.prefillHora;
    }
  }

  submit(): void {
    if (!this.paciente.trim() || !this.medicoId || !this.fecha || !this.hora) return;

    const fecha_hora = `${this.fecha}T${this.hora}:00`;

    this.createCita.emit({
      paciente: this.paciente.trim(),
      medico: this.medicoId,
      fecha_hora,
      estado: this.estado,
    });

    // limpiar (pero dejamos médico/fecha/hora tal cual si venían precargados? aquí lo dejamos limpio total)
    this.paciente = '';
    this.medicoId = null;
    this.fecha = '';
    this.hora = '';
    this.estado = 'CONFIRMADA';
  }
}