import { Component, inject, signal, computed } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DatePipe, CurrencyPipe } from '@angular/common';
import { ReservaService } from '../../services/reserva.service';
import { CATEGORIAS_TURISTA } from '../../models/reserva.model';

/**
 * Página de Sistema de Reservas Turísticas — consigna punto 3.
 * CRUD completo con formulario, validaciones, tabla con pipes y resumen estadístico.
 */
@Component({
  selector: 'app-reservas',
  imports: [FormsModule, DatePipe, CurrencyPipe],
  templateUrl: './reservas.html'
})
export class ReservasComponent {
  reservaService = inject(ReservaService);

  /** Categorías de turista para el select */
  categorias = CATEGORIAS_TURISTA;

  /** Campos del formulario como signals para que computed() los detecte */
  formDni             = signal<number | null>(null);
  formPrecio          = signal<number | null>(null);
  formCategoria       = signal<number | null>(null);
  formFecha           = signal<string>('');
  formEmail           = signal<string>('');
  formDestino         = signal<string>('');

  editandoId = signal<number | null>(null);
  submitted  = signal(false);

  /**
   * Precio final calculado AUTOMÁTICAMENTE cuando cambia precio o categoría.
   * Consigna: "Calcular automáticamente el precio final cuando: cambia categoría, cambia precio"
   */
  precioFinal = computed(() => {
    const precio = this.formPrecio();
    const cat    = this.formCategoria();
    if (!precio || precio <= 0 || !cat) return null;
    return this.reservaService.calcularPrecioFinal(precio, +cat);
  });

  /**
   * Descuento de la categoría actual para mostrar en el panel.
   */
  descuentoActual = computed(() => {
    const cat = this.formCategoria();
    if (!cat) return 0;
    return this.categorias.find(c => c.codigo === +cat)?.descuento ?? 0;
  });

  /**
   * Controla visibilidad del panel de precio final.
   * Consigna: "Mostrar solo si: precio válido, categoría válida"
   */
  mostrarTotal = computed(() =>
    (this.formPrecio() ?? 0) > 0 &&
    this.formCategoria() !== null &&
    this.categorias.some(c => c.codigo === this.formCategoria())
  );

  /** Envío del formulario: agregar o editar */
  onSubmit(): void {
    this.submitted.set(true);
    const precio    = this.formPrecio();
    const categoria = this.formCategoria();
    const fecha     = this.formFecha();
    const email     = this.formEmail();
    const destino   = this.formDestino();
    const dni       = this.formDni();

    if (!dni || !precio || !categoria || !fecha || !email || !destino) return;

    const datos = {
      dni,
      precio,
      categoriaTurista: +categoria,  // garantizar number, no string
      fechaReserva: new Date(fecha + 'T12:00:00'),
      email,
      destino
    };

    if (this.editandoId() !== null) {
      this.reservaService.editar(this.editandoId()!, datos);
    } else {
      this.reservaService.agregar(datos);
    }

    this.resetForm();
  }

  /** Carga los datos de una reserva en el formulario para editarla */
  editar(id: number): void {
    const r = this.reservaService.reservas().find(x => x.id === id);
    if (!r) return;
    this.editandoId.set(id);
    this.formDni.set(r.dni);
    this.formPrecio.set(r.precio);
    this.formCategoria.set(r.categoriaTurista);
    this.formFecha.set(new Date(r.fechaReserva).toISOString().split('T')[0]);
    this.formEmail.set(r.email);
    this.formDestino.set(r.destino);
    // Scroll al formulario
    document.getElementById('form-reserva')?.scrollIntoView({ behavior: 'smooth' });
  }

  /** Elimina una reserva con confirmación */
  eliminar(id: number): void {
    if (confirm('¿Eliminar esta reserva?')) {
      this.reservaService.eliminar(id);
    }
  }

  /** Limpia el formulario y cancela la edición */
  resetForm(): void {
    this.formDni.set(null);
    this.formPrecio.set(null);
    this.formCategoria.set(null);
    this.formFecha.set('');
    this.formEmail.set('');
    this.formDestino.set('');
    this.submitted.set(false);
    this.editandoId.set(null);
  }

  /** Nombre de la categoría por código */
  nombreCategoria(codigo: number): string {
    return this.categorias.find(c => c.codigo === codigo)?.nombre ?? '';
  }
}
