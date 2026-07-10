import { Routes } from '@angular/router';
import { BicicletasComponent } from './components/bicicletas/bicicletas.component';
import { ClientesComponent } from './components/clientes/clientes.component';
import { AlquileresComponent } from './components/alquileres/alquileres.component';
import { EstacionesComponent } from './components/estaciones/estaciones.component';

export const routes: Routes = [
  { path: '', redirectTo: 'bicicletas', pathMatch: 'full' },
  { path: 'bicicletas', component: BicicletasComponent },
  { path: 'clientes', component: ClientesComponent },
  { path: 'alquileres', component: AlquileresComponent },
  { path: 'estaciones', component: EstacionesComponent },
];
