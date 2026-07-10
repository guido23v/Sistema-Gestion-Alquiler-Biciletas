import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Alquiler } from '../../models/alquiler.model';
import { Cliente } from '../../models/cliente.model';
import { Bicicleta } from '../../models/bicicleta.model';
import { AlquilerService } from '../../services/alquiler.service';
import { ClienteService } from '../../services/cliente.service';
import { BicicletaService } from '../../services/bicicleta.service';

@Component({
  selector: 'app-alquileres',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './alquileres.component.html',
})
export class AlquileresComponent implements OnInit {
  alquileres: Alquiler[] = [];
  clientes: Cliente[] = [];
  bicicletas: Bicicleta[] = [];
  form: Partial<Alquiler> = { cliente_id: undefined, bicicleta_id: undefined };
  error = '';

  constructor(
    private alquilerService: AlquilerService,
    private clienteService: ClienteService,
    private bicicletaService: BicicletaService
  ) {}

  ngOnInit(): void {
    this.cargar();
    this.clienteService.getAll().subscribe((data) => (this.clientes = data));
    this.bicicletaService.getAll().subscribe((data) => (this.bicicletas = data));
  }

  get bicicletasDisponibles(): Bicicleta[] {
    return this.bicicletas.filter((b) => b.estado === 'disponible');
  }

  cargar(): void {
    this.alquilerService.getAll().subscribe({
      next: (data) => (this.alquileres = data),
      error: (err) => (this.error = 'No se pudieron cargar los alquileres: ' + err.message),
    });
  }

  registrar(): void {
    this.error = '';
    if (!this.form.cliente_id || !this.form.bicicleta_id) {
      this.error = 'Selecciona cliente y bicicleta';
      return;
    }
    this.alquilerService.create(this.form as Alquiler).subscribe({
      next: () => {
        this.form = { cliente_id: undefined, bicicleta_id: undefined };
        this.cargar();
        this.bicicletaService.getAll().subscribe((data) => (this.bicicletas = data));
      },
      error: (err) => (this.error = err.error?.error || 'Error al registrar alquiler'),
    });
  }

  finalizar(id?: number): void {
    if (!id) return;
    this.alquilerService.finalizar(id).subscribe({
      next: () => {
        this.cargar();
        this.bicicletaService.getAll().subscribe((data) => (this.bicicletas = data));
      },
      error: (err) => (this.error = err.error?.error || 'Error al finalizar alquiler'),
    });
  }

  eliminar(id?: number): void {
    if (!id || !confirm('¿Eliminar este registro de alquiler?')) return;
    this.alquilerService.delete(id).subscribe({
      next: () => this.cargar(),
      error: (err) => (this.error = err.error?.error || 'Error al eliminar'),
    });
  }
}
