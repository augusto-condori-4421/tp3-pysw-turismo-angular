import { Component, AfterViewInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PaquetesTuristicosComponent } from '../../components/paquetes-turisticos/paquetes-turisticos';
import AOS from 'aos';

/**
 * Página de Precios.
 * Integra el componente paquetes-turisticos (consigna punto 2).
 */
@Component({
  selector: 'app-precios',
  imports: [RouterLink, PaquetesTuristicosComponent],
  templateUrl: './precios.html'
})
export class PreciosComponent implements AfterViewInit {
  ngAfterViewInit(): void {
    AOS.init({ duration: 800, once: true, offset: 80 });
  }
}
