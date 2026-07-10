import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Cliente } from '../../models/cliente.model';
import { ClienteService } from '../../services/cliente.service';

@Component({
  selector: 'app-clientes',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './clientes.component.html',
})
export class ClientesComponent implements OnInit {
  clientes: Cliente[] = [];
  form: Cliente = this.formVacio();
  editando = false;
  error = '';

  constructor(private service: ClienteService) {}

  ngOnInit(): void {
    this.cargar();
  }

  cargar(): void {
    this.service.getAll().subscribe({
      next: (data) => (this.clientes = data),
      error: (err) => (this.error = 'No se pudieron cargar los clientes: ' + err.message),
    });
  }

  formVacio(): Cliente {
    return { nombre: '', documento: '', telefono: '', email: '' };
  }

  guardar(): void {
    this.error = '';
    const accion = this.editando && this.form.cliente_id
      ? this.service.update(this.form.cliente_id, this.form)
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

  editar(c: Cliente): void {
    this.form = { ...c };
    this.editando = true;
  }

  cancelar(): void {
    this.form = this.formVacio();
    this.editando = false;
    this.error = '';
  }

  eliminar(id?: number): void {
    if (!id || !confirm('¿Eliminar este cliente?')) return;
    this.service.delete(id).subscribe({
      next: () => this.cargar(),
      error: (err) => (this.error = err.error?.error || 'Error al eliminar'),
    });
  }
}
