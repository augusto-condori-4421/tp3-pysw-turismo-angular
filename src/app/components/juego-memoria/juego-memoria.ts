import { Component, signal, computed } from '@angular/core';
import { NgClass } from '@angular/common';

/** Interfaz de una carta del juego */
interface Carta {
  id: number;         // ID único de la carta en el tablero
  pairId: number;     // ID compartido por las dos cartas de la misma pareja
  img: string;
  nombre: string;
  volteada: boolean;  // Visible momentáneamente
  emparejada: boolean;// Emparejada definitivamente
}

/**
 * Componente 4 — Juego de Memoria Turística.
 * 12 cartas, 6 parejas, mezcla aleatoria, contador de intentos.
 * Victoria: descubre todas. Derrota: agota los intentos.
 */
@Component({
  selector: 'app-juego-memoria',
  imports: [NgClass],
  templateUrl: './juego-memoria.html'
})
export class JuegoMemoriaComponent {

  /** Límite de intentos */
  readonly MAX_INTENTOS = 20;

  /** Pares de destinos — 6 parejas usando las imágenes disponibles */
  private readonly PARES = [
    { pairId: 1, img: 'assets/machu-picchu.webp',        nombre: 'Machu Picchu' },
    { pairId: 2, img: 'assets/cataratas-iguazu.webp',    nombre: 'Cataratas Iguazú' },
    { pairId: 3, img: 'assets/patagonia.webp',           nombre: 'Patagonia' },
    { pairId: 4, img: 'assets/buenos-aires.webp',        nombre: 'Buenos Aires' },
    { pairId: 5, img: 'assets/rio-de-janeiro.webp',      nombre: 'Río de Janeiro' },
    { pairId: 6, img: 'assets/cartagena-de-indias.webp', nombre: 'Cartagena' },
  ];

  // Estado del juego
  cartas        = signal<Carta[]>([]);
  intentos      = signal(0);
  juegoIniciado = signal(false);
  bloqueado     = signal(false);  // Bloqueo durante la animación de "no-match"

  // Cartas volteadas actualmente (máximo 2)
  private cartasVolteadas: Carta[] = [];

  // Computed: victoria y derrota
  victoria = computed(() => this.cartas().every(c => c.emparejada));
  derrota  = computed(() => !this.victoria() && this.intentos() >= this.MAX_INTENTOS);
  juegoTerminado = computed(() => this.victoria() || this.derrota());

  /** Inicia o reinicia el juego */
  iniciar(): void {
    // Crear 12 cartas (6 pares duplicados) y mezclarlas
    const todas: Carta[] = [];
    this.PARES.forEach(par => {
      todas.push({ id: 0, pairId: par.pairId, img: par.img, nombre: par.nombre, volteada: false, emparejada: false });
      todas.push({ id: 0, pairId: par.pairId, img: par.img, nombre: par.nombre, volteada: false, emparejada: false });
    });

    // Mezcla aleatoria (Fisher-Yates)
    for (let i = todas.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [todas[i], todas[j]] = [todas[j], todas[i]];
    }

    // Asignar IDs únicos
    todas.forEach((c, i) => c.id = i);

    this.cartas.set(todas);
    this.intentos.set(0);
    this.juegoIniciado.set(true);
    this.bloqueado.set(false);
    this.cartasVolteadas = [];
  }

  /** Voltea una carta al hacer clic */
  voltear(carta: Carta): void {
    // Ignorar si: juego no iniciado, carta ya emparejada, ya volteada, bloqueado, o ya hay 2 volteadas
    if (!this.juegoIniciado() || carta.emparejada || carta.volteada
        || this.bloqueado() || this.juegoTerminado()) return;

    // Voltear la carta
    this.cartas.update(lista =>
      lista.map(c => c.id === carta.id ? { ...c, volteada: true } : c)
    );
    this.cartasVolteadas.push({ ...carta, volteada: true });

    // Si es la segunda carta, evaluar el par
    if (this.cartasVolteadas.length === 2) {
      this.intentos.update(n => n + 1);
      this.bloqueado.set(true);
      this._evaluarPar();
    }
  }

  /** Evalúa si las dos cartas volteadas son pareja */
  private _evaluarPar(): void {
    const [a, b] = this.cartasVolteadas;

    if (a.pairId === b.pairId) {
      // ¡Coinciden! Quedan visibles
      setTimeout(() => {
        this.cartas.update(lista =>
          lista.map(c => c.pairId === a.pairId ? { ...c, emparejada: true } : c)
        );
        this.cartasVolteadas = [];
        this.bloqueado.set(false);
      }, 600);
    } else {
      // No coinciden, se tapan después de 1 segundo
      setTimeout(() => {
        this.cartas.update(lista =>
          lista.map(c => (c.id === a.id || c.id === b.id) ? { ...c, volteada: false } : c)
        );
        this.cartasVolteadas = [];
        this.bloqueado.set(false);
      }, 1000);
    }
  }

  /** Intentos restantes */
  get intentosRestantes(): number {
    return this.MAX_INTENTOS - this.intentos();
  }
}
