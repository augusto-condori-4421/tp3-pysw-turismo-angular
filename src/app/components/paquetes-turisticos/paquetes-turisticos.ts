import { Component, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { CarritoService } from '../../services/carrito.service';

/** Interfaz de un paquete turístico */
interface Paquete {
  id: number;
  nombre: string;
  descripcion: string;
  img: string;
  precio: number;
}

/**
 * Componente 2 — Paquetes Turísticos con carrito.
 * Consigna: cards, botón Reservar, modal carrito, cantidad, eliminar, vaciar.
 */
@Component({
  selector: 'app-paquetes-turisticos',
  imports: [CurrencyPipe],
  templateUrl: './paquetes-turisticos.html'
})
export class PaquetesTuristicosComponent {

  carrito = inject(CarritoService);

  /** Array de paquetes turísticos disponibles */
  paquetes: Paquete[] = [
    { id: 1, nombre: 'Paquete Bariloche',     descripcion: '7 días all inclusive con ski y lago',    img: 'assets/patagonia.webp',          precio: 450000 },
    { id: 2, nombre: 'Paquete Iguazú',        descripcion: '5 días con excursiones a las cataratas',  img: 'assets/cataratas-iguazu.webp',    precio: 320000 },
    { id: 3, nombre: 'Paquete Buenos Aires',  descripcion: '4 días city tour y gastronomía porteña',  img: 'assets/buenos-aires.webp',        precio: 280000 },
    { id: 4, nombre: 'Paquete Machu Picchu',  descripcion: '8 días cultura inca con guía privado',    img: 'assets/machu-picchu.webp',        precio: 580000 },
    { id: 5, nombre: 'Paquete Cartagena',     descripcion: '6 días sol, playa y ciudad amurallada',   img: 'assets/cartagena-de-indias.webp', precio: 395000 },
    { id: 6, nombre: 'Paquete Río Carnaval',  descripcion: '7 días con experiencia Carnaval',         img: 'assets/rio-de-janeiro.webp',      precio: 520000 },
  ];

  /** Agrega un paquete al carrito y abre el modal */
  reservar(paquete: Paquete): void {
    this.carrito.agregar({ id: paquete.id, nombre: paquete.nombre, precio: paquete.precio, img: paquete.img });
    // Abrir modal Bootstrap programáticamente
    const modalEl = document.getElementById('modalCarrito');
    if (modalEl) {
      const modal = (window as any).bootstrap.Modal.getOrCreateInstance(modalEl);
      modal.show();
    }
  }
}
