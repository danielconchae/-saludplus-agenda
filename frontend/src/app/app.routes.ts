import { Routes } from '@angular/router';

import { AgendaPage } from './pages/agenda-page/agenda-page';
import { MedicosPage } from './pages/medicos-page/medicos-page';
import { CitasPage } from './pages/citas-page/citas-page';

export const routes: Routes = [
  { path: '', redirectTo: 'agenda', pathMatch: 'full' },
  { path: 'agenda', component: AgendaPage },
  { path: 'medicos', component: MedicosPage },
  { path: 'citas', component: CitasPage },
  { path: '**', redirectTo: 'agenda' },
];