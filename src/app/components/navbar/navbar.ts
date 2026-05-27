import { Component, inject, HostListener, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { ThemeService } from '../../services/theme.service';
import { CarritoService } from '../../services/carrito.service';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html'
})
export class NavbarComponent {
  theme  = inject(ThemeService);
  carrito = inject(CarritoService);

  // Controla cuál mega-menú está abierto (por nombre)
  megaAbierto = signal<string | null>(null);

  toggleMega(nombre: string): void {
    this.megaAbierto.update(v => (v === nombre ? null : nombre));
  }

  // Cierra el mega-menú al hacer clic fuera
  @HostListener('document:click', ['$event'])
  onDocClick(e: Event): void {
    const target = e.target as HTMLElement;
    if (!target.closest('.dropdown-mega')) {
      this.megaAbierto.set(null);
    }
  }
}
