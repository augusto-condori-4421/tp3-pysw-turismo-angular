import { Injectable, signal, computed } from '@angular/core';
import { Reserva, CATEGORIAS_TURISTA } from '../models/reserva.model';

/**
 * Servicio CRUD para Reservas Turísticas
 * Implementa: agregar, editar, eliminar, listar reservas
 */
@Injectable({ providedIn: 'root' })
export class ReservaService {
  // Signal con la lista de reservas
  private _reservas = signal<Reserva[]>([]);
  private _nextId = 1;

  /** Lista de reservas (solo lectura) */
  reservas = this._reservas.asReadonly();

  /** Resumen estadístico calculado reactivamente */
  resumen = computed(() => {
    const lista = this._reservas();
    return {
      totalEstudiantes: lista.filter(r => r.categoriaTurista === 1).length,
      totalJubilados:   lista.filter(r => r.categoriaTurista === 2).length,
      totalExtranjeros: lista.filter(r => r.categoriaTurista === 3).length,
      totalParticulares:lista.filter(r => r.categoriaTurista === 4).length,
      totalRecaudado:   lista.reduce((sum, r) => sum + r.precioFinal, 0),
    };
  });

  /** Agrega una nueva reserva */
  agregar(datos: Omit<Reserva, 'id' | 'precioFinal'>): void {
    const precioFinal = this.calcularPrecioFinal(datos.precio, datos.categoriaTurista);
    const nueva: Reserva = { ...datos, id: this._nextId++, precioFinal };
    this._reservas.update(lista => [...lista, nueva]);
  }

  /** Edita una reserva existente por id */
  editar(id: number, datos: Omit<Reserva, 'id' | 'precioFinal'>): void {
    const precioFinal = this.calcularPrecioFinal(datos.precio, datos.categoriaTurista);
    this._reservas.update(lista =>
      lista.map(r => r.id === id ? { ...datos, id, precioFinal } : r)
    );
  }

  /** Elimina una reserva por id */
  eliminar(id: number): void {
    this._reservas.update(lista => lista.filter(r => r.id !== id));
  }

  /**
   * Calcula el precio final según categoría y descuento
   * Ej: Estudiante (1) → 35% de descuento
   */
  calcularPrecioFinal(precio: number, categoria: number): number {
    const cat = CATEGORIAS_TURISTA.find(c => c.codigo === categoria);
    if (!cat) return precio;
    return precio * (1 - cat.descuento / 100);
  }
}
