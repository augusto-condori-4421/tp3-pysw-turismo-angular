import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface Agente {
  nombre: string;
  rol: string;
  sede: string;
  rating: number;
  resenas: number;
  estrellas: number;
  especialidades: string[];
  telefono: string;
  delay: number;
}

@Component({
  selector: 'app-agencias',
  imports: [RouterLink],
  templateUrl: './agencias.html'
})
export class AgenciasComponent {
  agentes: Agente[] = [
    { nombre: 'Lucía Fernández', rol: 'Especialista en Aventura', sede: 'Sede Central', rating: 5.0, resenas: 142, estrellas: 5,
      especialidades: ['Trekking y aventura en montaña', 'Patagonia Argentina y Chilena', 'Machu Picchu y Camino Inca', 'Grupos y viajes corporativos'],
      telefono: '(388) 422-1001', delay: 0 },
    { nombre: 'Roberto Paz', rol: 'Experto en Cultura', sede: 'Sede Jujuy', rating: 4.0, resenas: 98, estrellas: 4,
      especialidades: ['Circuitos culturales andinos', 'Quebrada de Humahuaca', 'Turismo arqueológico', 'Viajes en familia'],
      telefono: '(388) 422-1002', delay: 100 },
    { nombre: 'Valeria Torres', rol: 'Destinos de Playa', sede: 'Sede Salta', rating: 4.8, resenas: 176, estrellas: 5,
      especialidades: ['Caribe y playas tropicales', 'Brasil — Río, Salvador, Florianópolis', 'Lunas de miel y románticos', 'All inclusive y resorts'],
      telefono: '(387) 422-1003', delay: 200 },
    { nombre: 'Marcos Gutiérrez', rol: 'Turismo Gastronómico', sede: 'Sede Mendoza', rating: 4.7, resenas: 89, estrellas: 5,
      especialidades: ['Rutas del vino en Mendoza', 'Gastronomía porteña y regional', 'Tours de bodegas y viñedos', 'Festivales gastronómicos'],
      telefono: '(261) 422-1004', delay: 0 },
    { nombre: 'Ana Romero', rol: 'Viajes Religiosos', sede: 'Sede Central', rating: 5.0, resenas: 63, estrellas: 5,
      especialidades: ['Peregrinaciones y retiros', 'Santuario de Luján', 'Grupos parroquiales y diocesanos', 'San Cayetano y circuitos santos'],
      telefono: '(388) 422-1005', delay: 100 },
    { nombre: 'Diego Soria', rol: 'Ecoturismo y Naturaleza', sede: 'Sede Bariloche', rating: 4.3, resenas: 117, estrellas: 4,
      especialidades: ['Ecoturismo y conservación', 'Parques nacionales de la Patagonia', 'Observación de fauna silvestre', 'Circuitos de ski y nieve'],
      telefono: '(294) 422-1006', delay: 200 },
  ];
}
