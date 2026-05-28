import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Articulo {
  titulo: string;
  img: string;
  badge: string;
  badgeClass: string;
  fecha: string;
  lectura: string;
  preview: string;
  autor: string;
  autorInicial: string;
  tag: string;
  featured: boolean;
}

interface Comentario {
  nombre: string;
  inicial: string;
  fecha: string;
  texto: string;
  esAutor?: boolean;
  marginLeft?: boolean;
}

@Component({
  selector: 'app-blog',
  imports: [FormsModule],
  templateUrl: './blog.html'
})
export class BlogComponent {
  filtro = signal<string>('all');

  articulos: Articulo[] = [
    { titulo: '10 rutas de trekking imprescindibles en la Patagonia que todo aventurero debe conocer', img: 'assets/patagonia.webp', badge: 'Aventura', badgeClass: 'bg-primary', fecha: '15 de abril, 2024', lectura: '8 min', preview: 'La Patagonia es el destino soñado para los amantes del trekking.', autor: 'Lucía Fernández', autorInicial: 'L', tag: 'aventura', featured: true },
    { titulo: 'Guía completa para visitar Cusco sin perderte nada', img: 'assets/cusco-peru.webp', badge: 'Cultura', badgeClass: 'bg-warning text-dark', fecha: '8 abr, 2024', lectura: '5 min', preview: 'Cusco te espera con sus calles empedradas y su historia milenaria.', autor: 'Roberto Paz', autorInicial: 'R', tag: 'cultura', featured: false },
    { titulo: 'Los mejores restaurantes de Buenos Aires para foodlovers', img: 'assets/buenos-aires.webp', badge: 'Gastronomía', badgeClass: 'bg-success', fecha: '1 abr, 2024', lectura: '6 min', preview: 'Un recorrido por la gastronomía porteña que no te podés perder.', autor: 'Marcos Gutiérrez', autorInicial: 'M', tag: 'gastronomia', featured: false },
    { titulo: 'Qué llevar en tu mochila: la guía definitiva', img: 'assets/cartagena-de-indias.webp', badge: 'Viaje', badgeClass: 'bg-primary', fecha: '25 mar, 2024', lectura: '4 min', preview: 'Todo lo que necesitás saber para armar la mochila perfecta.', autor: 'Valeria Torres', autorInicial: 'V', tag: 'viaje', featured: false },
    { titulo: 'El amanecer en Machu Picchu: cómo organizar la experiencia perfecta', img: 'assets/machu-picchu.webp', badge: 'Cultura', badgeClass: 'bg-warning text-dark', fecha: '20 mar, 2024', lectura: '5 min', preview: 'Madrugar nunca fue tan gratificante. Te contamos cómo llegar primero a la Puerta del Sol.', autor: 'Roberto Paz', autorInicial: 'R', tag: 'cultura', featured: false },
    { titulo: 'Lima: la capital gastronómica de América Latina', img: 'assets/cartagena-de-indias.webp', badge: 'Gastronomía', badgeClass: 'bg-success', fecha: '10 mar, 2024', lectura: '6 min', preview: 'Ceviche, causa limeña, anticuchos. Lima es un festival de sabores.', autor: 'Marcos Gutiérrez', autorInicial: 'M', tag: 'gastronomia', featured: false },
    { titulo: 'Iguazú en 3 días: itinerario completo', img: 'assets/cataratas-iguazu.webp', badge: 'Viaje', badgeClass: 'bg-primary', fecha: '1 mar, 2024', lectura: '4 min', preview: '¿Cuánto tiempo necesitás en Iguazú? Te armamos el itinerario ideal.', autor: 'Valeria Torres', autorInicial: 'V', tag: 'viaje', featured: false },
  ];

  articulosFiltrados = () =>
    this.filtro() === 'all'
      ? this.articulos
      : this.articulos.filter(a => a.tag === this.filtro());

  setFiltro(tag: string): void {
    this.filtro.set(tag);
  }

  // Comentarios simulados
  comentarios: Comentario[] = [
    { nombre: 'Martina López', inicial: 'M', fecha: '16 de abril, 2024', texto: '¡Excelente artículo! Hice el W Trek en Torres del Paine el año pasado y fue la experiencia más increíble de mi vida.' },
    { nombre: 'Agustín Pereyra', inicial: 'A', fecha: '17 de abril, 2024', texto: '¿Cuál es la mejor época para hacer el Chaltén? Estoy planeando ir en noviembre.' },
    { nombre: 'Lucía Fernández', inicial: 'L', fecha: '17 de abril, 2024', texto: '¡Hola Agustín! Noviembre es ideal: el clima comienza a mejorar y hay menos turistas que en enero/febrero.', esAutor: true, marginLeft: true },
    { nombre: 'Sofía Ruiz', inicial: 'S', fecha: '18 de abril, 2024', texto: 'Me encantó el artículo. Voy en marzo con mi pareja, ¿recomiendan algún alojamiento especial en El Calafate?' },
  ];

  commentForm = { nombre: '', email: '', texto: '' };
  commentSubmitted = false;

  submitComment(e: Event): void {
    e.preventDefault();
    if (!this.commentForm.nombre || !this.commentForm.email || !this.commentForm.texto) return;
    this.comentarios.push({
      nombre: this.commentForm.nombre,
      inicial: this.commentForm.nombre.charAt(0).toUpperCase(),
      fecha: new Date().toLocaleDateString('es-AR', { year: 'numeric', month: 'long', day: 'numeric' }),
      texto: this.commentForm.texto
    });
    this.commentSubmitted = true;
    this.commentForm = { nombre: '', email: '', texto: '' };
  }
}
