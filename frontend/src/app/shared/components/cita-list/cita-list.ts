import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { MatTableModule } from '@angular/material/table';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';

import { Cita, EstadoCita } from '../../models/cita.model';
import { Medico } from '../../models/medico.model';
import { CitaFilters } from '../../services/citas-api.service';

@Component({
  selector: 'app-cita-list',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatTableModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
  ],
  templateUrl: './cita-list.html',
  styleUrl: './cita-list.scss',
})
export class CitaList {
  @Input() medicos: Medico[] = [];
  @Input() citas: Cita[] = [];
  @Output() filtersChange = new EventEmitter<CitaFilters>();

  displayedColumns: string[] = ['id', 'paciente', 'medico', 'fecha_hora', 'estado'];

  // filtros
  paciente = '';
  medico = '';
  estado: EstadoCita | '' = '';
  especialidad = '';
  fecha_inicio = '';
  fecha_fin = '';

  estados: Array<EstadoCita | ''> = ['', 'CONFIRMADA', 'REALIZADA', 'CANCELADA'];

  applyFilters(): void {
    this.filtersChange.emit({
      paciente: this.paciente || undefined,
      medico: this.medico || undefined,
      estado: (this.estado || undefined) as any,
      especialidad: this.especialidad || undefined,
      fecha_inicio: this.fecha_inicio || undefined,
      fecha_fin: this.fecha_fin || undefined,
    });
  }

  clearFilters(): void {
    this.paciente = '';
    this.medico = '';
    this.estado = '';
    this.especialidad = '';
    this.fecha_inicio = '';
    this.fecha_fin = '';
    this.applyFilters();
  }

  medicoLabel(id: number): string {
    const m = this.medicos.find((x) => x.id === id);
    return m ? `${m.nombre} (${m.especialidad})` : `Médico #${id}`;
  }
}