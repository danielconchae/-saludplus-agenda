import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

import { Cita } from '../../models/cita.model';
import { Medico } from '../../models/medico.model';

type Slot = { time: string; reserved: boolean; paciente?: string; estado?: string };

@Component({
  selector: 'app-cita-calendar',
  standalone: true,
  imports: [CommonModule, FormsModule, MatFormFieldModule, MatSelectModule, MatInputModule, MatButtonModule],
  templateUrl: './cita-calendar.html',
  styleUrl: './cita-calendar.scss',
})
export class CitaCalendar {
  @Input() medicos: Medico[] = [];
  @Input() citas: Cita[] = [];

  @Output() pickSlot = new EventEmitter<{ medicoId: number; fecha: string; hora: string }>();

  selectedDate = ''; // YYYY-MM-DD
  medicoId: number | null = null;

  startHour = 9;
  endHour = 17;
  stepMinutes = 30;

  medicoLabel(id: number): string {
    const m = this.medicos.find((x) => x.id === id);
    return m ? `${m.nombre} (${m.especialidad})` : `Médico #${id}`;
  }

  private buildSlots(): Slot[] {
    const slots: Slot[] = [];
    for (let h = this.startHour; h <= this.endHour; h++) {
      for (let m = 0; m < 60; m += this.stepMinutes) {
        const hh = String(h).padStart(2, '0');
        const mm = String(m).padStart(2, '0');
        slots.push({ time: `${hh}:${mm}`, reserved: false });
      }
    }
    return slots;
  }

  private citasDelDiaMedico(): Cita[] {
    if (!this.selectedDate || !this.medicoId) return [];
    return this.citas.filter(
      (c) => c.medico === this.medicoId && (c.fecha_hora || '').startsWith(this.selectedDate)
    );
  }

  get slotsDelDia(): Slot[] {
    if (!this.selectedDate || !this.medicoId) return [];

    const slots = this.buildSlots();
    const citas = this.citasDelDiaMedico();

    const map = new Map<string, Cita>();
    for (const c of citas) {
      const time = (c.fecha_hora || '').substring(11, 16); // HH:mm
      map.set(time, c);
    }

    return slots.map((s) => {
      const c = map.get(s.time);
      if (c) return { time: s.time, reserved: true, paciente: c.paciente, estado: c.estado };
      return s;
    });
  }

  onPick(time: string): void {
    if (!this.medicoId || !this.selectedDate) return;
    this.pickSlot.emit({ medicoId: this.medicoId, fecha: this.selectedDate, hora: time });
  }
}