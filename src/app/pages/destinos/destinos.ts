import { Component, signal, AfterViewInit } from '@angular/core';
import { SlideDestinosComponent } from '../../components/slide-destinos/slide-destinos';
import AOS from 'aos';

/** Destino para la galería con filtros */
interface DestinoGallery {
  nombre: string;
  pais: string;
  badge: string;
  badgeClass: string;
  img: string;
  cat: string;
}

/**
 * Página de Destinos.
 * Integra el componente slide-destinos (consigna punto 1).
 * Tiene filtros por categoría y galería de destinos.
 */
@Component({
  selector: 'app-destinos',
  imports: [SlideDestinosComponent],
  templateUrl: './destinos.html'
})
export class DestinosComponent implements AfterViewInit {

  filtro = signal<string>('all');

  destinos: DestinoGallery[] = [
    { nombre: 'Machu Picchu',       pais: 'Perú · Patrimonio UNESCO',          badge: 'Cultural',    badgeClass: 'bg-warning text-dark', img: 'assets/machu-picchu.webp',        cat: 'cultural'   },
    { nombre: 'Río de Janeiro',     pais: 'Brasil · Copacabana',               badge: 'Sol y Playa', badgeClass: 'bg-success',           img: 'assets/rio-de-janeiro.webp',      cat: 'playa'      },
    { nombre: 'Patagonia',          pais: 'Argentina · Torres del Paine',      badge: 'Naturaleza',  badgeClass: 'bg-primary',           img: 'assets/patagonia.webp',           cat: 'naturaleza' },
    { nombre: 'Cataratas del Iguazú',pais: 'Argentina / Brasil · 7 Maravillas',badge: 'Naturaleza',  badgeClass: 'bg-primary',           img: 'assets/cataratas-iguazu.webp',    cat: 'naturaleza' },
    { nombre: 'Buenos Aires',       pais: 'Argentina · Gastronomía y Tango',   badge: 'Cultural',    badgeClass: 'bg-warning text-dark', img: 'assets/buenos-aires.webp',        cat: 'cultural'   },
    { nombre: 'Cusco',              pais: 'Perú · Capital Inca',               badge: 'Cultural',    badgeClass: 'bg-warning text-dark', img: 'assets/cusco-peru.webp',          cat: 'cultural'   },
    { nombre: 'Santuario de Luján', pais: 'Argentina · Basílica Nacional',     badge: 'Religioso',   badgeClass: 'bg-danger',            img: 'assets/santuario-lujan.webp',     cat: 'religion'   },
    { nombre: 'Cartagena de Indias',pais: 'Colombia · Ciudad Amurallada',      badge: 'Sol y Playa', badgeClass: 'bg-success',           img: 'assets/cartagena-de-indias.webp', cat: 'playa'      },
    { nombre: 'Carnaval de Oruro',  pais: 'Bolivia · Patrimonio UNESCO',       badge: 'Cultural',    badgeClass: 'bg-primary',           img: 'assets/carnaval-oruro-bolivia.webp',cat:'cultural'  },
  ];

  destinosFiltrados = () =>
    this.filtro() === 'all'
      ? this.destinos
      : this.destinos.filter(d => d.cat === this.filtro());

  setFiltro(cat: string): void { this.filtro.set(cat); }

  ngAfterViewInit(): void {
    AOS.init({ duration: 800, once: true, offset: 80 });
  }
}
