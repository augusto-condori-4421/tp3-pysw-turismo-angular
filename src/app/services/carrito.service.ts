import { Injectable, signal, computed } from '@angular/core';

/** Ítem del carrito de paquetes turísticos */
export interface ItemCarrito {
  paqueteId: number;
  nombre: string;
  precio: number;
  img: string;
  cantidad: number;
}

/**
 * Servicio del carrito de paquetes turísticos
 * Gestiona: agregar, eliminar, modificar cantidad, vaciar, total
 */
@Injectable({ providedIn: 'root' })
export class CarritoService {
  // Signal con los ítems del carrito
  private _items = signal<ItemCarrito[]>([]);

  /** Lista de ítems (solo lectura) */
  items = this._items.asReadonly();

  /** Total de ítems (para el badge del carrito) */
  cantidadTotal = computed(() =>
    this._items().reduce((sum, i) => sum + i.cantidad, 0)
  );

  /** Precio total del carrito */
  precioTotal = computed(() =>
    this._items().reduce((sum, i) => sum + i.precio * i.cantidad, 0)
  );

  /** Agrega un paquete al carrito (o incrementa cantidad si ya existe) */
  agregar(paquete: { id: number; nombre: string; precio: number; img: string }): void {
    this._items.update(items => {
      const existente = items.find(i => i.paqueteId === paquete.id);
      if (existente) {
        return items.map(i =>
          i.paqueteId === paquete.id ? { ...i, cantidad: i.cantidad + 1 } : i
        );
      }
      return [...items, {
        paqueteId: paquete.id,
        nombre: paquete.nombre,
        precio: paquete.precio,
        img: paquete.img,
        cantidad: 1,
      }];
    });
  }

  /** Modifica la cantidad de un ítem (mínimo 1) */
  modificarCantidad(paqueteId: number, cantidad: number): void {
    if (cantidad < 1) { this.eliminar(paqueteId); return; }
    this._items.update(items =>
      items.map(i => i.paqueteId === paqueteId ? { ...i, cantidad } : i)
    );
  }

  /** Elimina un paquete del carrito */
  eliminar(paqueteId: number): void {
    this._items.update(items => items.filter(i => i.paqueteId !== paqueteId));
  }

  /** Vacía el carrito completo */
  vaciar(): void {
    this._items.set([]);
  }
}
