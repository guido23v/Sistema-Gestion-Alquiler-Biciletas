import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Bicicleta } from '../../models/bicicleta.model';
import { BicicletaService } from '../../services/bicicleta.service';

@Component({
  selector: 'app-bicicletas',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './bicicletas.component.html',
})
export class BicicletasComponent implements OnInit {
  bicicletas: Bicicleta[] = [];
  form: Bicicleta = this.formVacio();
  editando = false;
  error = '';

  tipos = ['urbana', 'montaña', 'electrica', 'ruta'];
  estados = ['disponible', 'alquilada', 'mantenimiento', 'fuera_de_servicio'];

  constructor(private service: BicicletaService) {}

  ngOnInit(): void {
    this.cargar();
  }

  cargar(): void {
    this.service.getAll().subscribe({
      next: (data) => (this.bicicletas = data),
      error: (err) => (this.error = 'No se pudieron cargar las bicicletas: ' + err.message),
    });
  }

  formVacio(): Bicicleta {
    return { codigo: '', tipo: 'urbana', estado: 'disponible', ubicacion_actual: '' };
  }

  guardar(): void {
    this.error = '';
    const accion = this.editando && this.form.bicicleta_id
      ? this.service.update(this.form.bicicleta_id, this.form)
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

  editar(b: Bicicleta): void {
    this.form = { ...b };
    this.editando = true;
  }

  cancelar(): void {
    this.form = this.formVacio();
    this.editando = false;
    this.error = '';
  }

  eliminar(id?: number): void {
    if (!id || !confirm('¿Eliminar esta bicicleta?')) return;
    this.service.delete(id).subscribe({
      next: () => this.cargar(),
      error: (err) => (this.error = err.error?.error || 'Error al eliminar'),
    });
  }
}
