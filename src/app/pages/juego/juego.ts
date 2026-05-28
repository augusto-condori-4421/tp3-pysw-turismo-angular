import { Component, AfterViewInit } from '@angular/core';
import { JuegoMemoriaComponent } from '../../components/juego-memoria/juego-memoria';
import AOS from 'aos';

/**
 * Página del Juego de Memoria Turística.
 * Contiene el componente app-juego-memoria (consigna punto 4).
 */
@Component({
  selector: 'app-juego',
  imports: [JuegoMemoriaComponent],
  templateUrl: './juego.html'
})
export class JuegoComponent implements AfterViewInit {
  ngAfterViewInit(): void {
    AOS.init({ duration: 800, once: true, offset: 80 });
  }
}
