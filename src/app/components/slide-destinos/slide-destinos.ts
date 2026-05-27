import { Component, signal, computed } from '@angular/core';
import { NgClass } from '@angular/common';

/** Interfaz de destino para el slide */
interface DestinoSlide {
  nombre: string;
  descripcion: string;
  img: string;
}

/**
 * Componente 1 — Slide turístico personalizado.
 * Consigna: botón siguiente, botón anterior, transición animada, responsive.
 */
@Component({
  selector: 'app-slide-destinos',
  imports: [NgClass],
  templateUrl: './slide-destinos.html'
})
export class SlideDestinosComponent {

  /** Array de destinos exacto de la consigna, usando las imágenes disponibles */
  destinos: DestinoSlide[] = [
    { nombre: 'Cataratas del Iguazú',     descripcion: 'Maravilla natural argentina',           img: 'assets/cataratas-iguazu.webp' },
    { nombre: 'Cerro 7 Colores / Jujuy',  descripcion: 'Paisajes únicos en el norte argentino', img: 'assets/cusco-peru.webp' },
    { nombre: 'Patagonia Argentina',       descripcion: 'El fin del mundo te espera',            img: 'assets/patagonia.webp' },
    { nombre: 'Buenos Aires',             descripcion: 'La ciudad que nunca duerme',             img: 'assets/buenos-aires.webp' },
    { nombre: 'Machu Picchu',             descripcion: 'La ciudad perdida de los Incas',         img: 'assets/machu-picchu.webp' },
  ];

  // Índice del destino actual (signal reactivo)
  indiceActual = signal(0);

  // Dirección de la transición ('left' | 'right')
  direccion = signal<'left' | 'right'>('right');

  /** Va al destino siguiente */
  siguiente(): void {
    this.direccion.set('right');
    this.indiceActual.update(i => (i + 1) % this.destinos.length);
  }

  /** Va al destino anterior */
  anterior(): void {
    this.direccion.set('left');
    this.indiceActual.update(i => (i - 1 + this.destinos.length) % this.destinos.length);
  }

  /** Navega a un destino específico por índice */
  irA(i: number): void {
    this.direccion.set(i > this.indiceActual() ? 'right' : 'left');
    this.indiceActual.set(i);
  }
}
