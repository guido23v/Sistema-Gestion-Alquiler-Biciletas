import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Estacion } from '../../models/estacion.model';
import { EstacionService } from '../../services/estacion.service';

@Component({
  selector: 'app-estaciones',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './estaciones.component.html',
})
export class EstacionesComponent implements OnInit {
  estaciones: Estacion[] = [];
  form: Estacion = this.formVacio();
  editando = false;
  error = '';

  constructor(private service: EstacionService) {}

  ngOnInit(): void {
    this.cargar();
  }

  cargar(): void {
    this.service.getAll().subscribe({
      next: (data) => (this.estaciones = data),
      error: (err) => (this.error = 'No se pudieron cargar las estaciones: ' + err.message),
    });
  }

  formVacio(): Estacion {
    return { nombre: '', direccion: '', capacidad: 10, ciudad: '' };
  }

  guardar(): void {
    this.error = '';
    const accion = this.editando && this.form.estacion_id
      ? this.service.update(this.form.estacion_id, this.form)
      : this.service.create(this.form);

    accion.subscribe({
      next: () => {
        this.form = this.formVacio();
        this.editando = false;
        this.cargar();
      },
      error: (err) => (this.error = err.error?.error || 'Error al guardar'),
    });
  }

  editar(e: Estacion): void {
    this.form = { ...e };
    this.editando = true;
  }

  cancelar(): void {
    this.form = this.formVacio();
    this.editando = false;
    this.error = '';
  }

  eliminar(id?: number): void {
    if (!id || !confirm('¿Eliminar esta estación?')) return;
    this.service.delete(id).subscribe({
      next: () => this.cargar(),
      error: (err) => (this.error = err.error?.error || 'Error al eliminar'),
    });
  }
}
