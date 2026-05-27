import { Component, AfterViewInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DestinoCardComponent } from '../../components/destino-card/destino-card';
import AOS from 'aos';

/**
 * Página principal — replica el index.html del TP2 en Angular.
 * Usa Bootstrap para el carousel de testimonios.
 * Usa IntersectionObserver para animar los contadores (igual que main.js del TP2).
 */
@Component({
  selector: 'app-home',
  imports: [RouterLink, DestinoCardComponent],
  templateUrl: './home.html'
})
export class HomeComponent implements AfterViewInit {

  ngAfterViewInit(): void {
    AOS.init({ duration: 800, once: true, offset: 80 });

    // Animar contadores al entrar en viewport (igual que main.js del TP2)
    const counters = document.querySelectorAll<HTMLElement>('[data-count]');
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target as HTMLElement;
        const target = +el.dataset['count']!;
        const start = performance.now();
        const step = (now: number) => {
          const p = Math.min((now - start) / 1800, 1);
          const ease = 1 - Math.pow(2, -10 * p);
          el.textContent = Math.floor(ease * target).toLocaleString('es-AR');
          if (p < 1) requestAnimationFrame(step);
          else el.textContent = target.toLocaleString('es-AR');
        };
        requestAnimationFrame(step);
        obs.unobserve(el);
      });
    }, { threshold: 0.5 });
    counters.forEach(el => obs.observe(el));
  }
}
