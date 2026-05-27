/**
 * Modelo de Reserva Turística
 */
export interface Reserva {
  id: number;
  dni: number;
  precio: number;
  categoriaTurista: number;  // 1=Estudiante, 2=Jubilado, 3=Extranjero, 4=Particular
  fechaReserva: Date;
  email: string;
  destino: string;
  precioFinal: number;
}

/**
 * Categorías de turista con sus descuentos
 */
export interface CategoriaTurista {
  codigo: number;
  nombre: string;
  descuento: number;  // porcentaje (0-100)
}

export const CATEGORIAS_TURISTA: CategoriaTurista[] = [
  { codigo: 1, nombre: 'Estudiante',  descuento: 35 },
  { codigo: 2, nombre: 'Jubilado',    descuento: 50 },
  { codigo: 3, nombre: 'Extranjero',  descuento: 10 },
  { codigo: 4, nombre: 'Particular',  descuento: 0  },
];
