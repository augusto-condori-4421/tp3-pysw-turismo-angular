import { Component, inject, signal, computed } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DatePipe, CurrencyPipe } from '@angular/common';
import { ReservaService } from '../../services/reserva.service';
import { CATEGORIAS_TURISTA } from '../../models/reserva.model';

@Component({
  selector: 'app-reservas',
  imports: [FormsModule, DatePipe, CurrencyPipe],
  templateUrl: './reservas.html'
})
export class ReservasComponent {
  reservaService = inject(ReservaService);
  categorias = CATEGORIAS_TURISTA;

  form = {
    dni: null as number | null,
    precio: null as number | null,
    categoriaTurista: null as number | null,
    fechaReserva: '',
    email: '',
    destino: ''
  };

  editandoId = signal<number | null>(null);
  submitted = signal(false);

  precioFinal = computed(() => {
    const precio = this.form.precio;
    const cat = this.form.categoriaTurista;
    if (!precio || !cat) return null;
    return this.reservaService.calcularPrecioFinal(precio, cat);
  });

  get mostrarTotal(): boolean {
    return this.form.precio !== null && this.form.precio > 0 && this.form.categoriaTurista !== null && this.categorias.some(c => c.codigo === this.form.categoriaTurista);
  }

  onSubmit(): void {
    this.submitted.set(true);
    if (!this.form.dni || !this.form.precio || !this.form.categoriaTurista || !this.form.fechaReserva || !this.form.email || !this.form.destino) return;

    const datos = {
      dni: this.form.dni,
      precio: this.form.precio,
      categoriaTurista: this.form.categoriaTurista,
      fechaReserva: new Date(this.form.fechaReserva),
      email: this.form.email,
      destino: this.form.destino
    };

    if (this.editandoId() !== null) {
      this.reservaService.editar(this.editandoId()!, datos);
      this.editandoId.set(null);
    } else {
      this.reservaService.agregar(datos);
    }

    this.resetForm();
  }

  editar(id: number): void {
    const r = this.reservaService.reservas().find(x => x.id === id);
    if (!r) return;
    this.editandoId.set(id);
    this.form = {
      dni: r.dni,
      precio: r.precio,
      categoriaTurista: r.categoriaTurista,
      fechaReserva: new Date(r.fechaReserva).toISOString().split('T')[0],
      email: r.email,
      destino: r.destino
    };
  }

  eliminar(id: number): void {
    if (confirm('¿Eliminar esta reserva?')) {
      this.reservaService.eliminar(id);
    }
  }

  resetForm(): void {
    this.form = { dni: null, precio: null, categoriaTurista: null, fechaReserva: '', email: '', destino: '' };
    this.submitted.set(false);
    this.editandoId.set(null);
  }
}
