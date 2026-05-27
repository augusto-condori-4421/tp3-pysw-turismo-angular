import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';

/**
 * Componente reutilizable: Card de destino turístico.
 * Usada en Home (destacados) y Destinos (galería).
 */
@Component({
  selector: 'app-destino-card',
  imports: [RouterLink],
  templateUrl: './destino-card.html'
})
export class DestinoCardComponent {
  @Input() img = '';
  @Input() alt = '';
  @Input() badge = '';
  @Input() badgeClass = 'bg-primary';
  @Input() titulo = '';
  @Input() precio = '';
  @Input() link = '/precios';
  /** Si es true renderiza la variante grande (hero card) */
  @Input() featured = false;
}
