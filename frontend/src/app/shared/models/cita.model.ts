export type EstadoCita = 'CONFIRMADA' | 'REALIZADA' | 'CANCELADA';

export interface Cita {
  id: number;
  paciente: string;
  medico: number;       // FK (id)
  fecha_hora: string;   // ISO string
  estado: EstadoCita;
}