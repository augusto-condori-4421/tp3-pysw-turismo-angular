import { Routes } from '@angular/router';
import { HomeComponent }      from './pages/home/home';
import { DestinosComponent }  from './pages/destinos/destinos';
import { AgenciasComponent }  from './pages/agencias/agencias';
import { ContactoComponent }  from './pages/contacto/contacto';
import { BlogComponent }      from './pages/blog/blog';
import { PreciosComponent }   from './pages/precios/precios';
import { PhishingComponent }  from './pages/phishing/phishing';
import { ReservasComponent }  from './pages/reservas/reservas';
import { JuegoComponent }     from './pages/juego/juego';

/**
 * Rutas de la aplicación ViajesMundo.
 * Cumple la consigna: Home, Destinos, Agencias, Contacto, Blog, Precios, Phishing, Reservas, Juego Memoria.
 */
export const routes: Routes = [
  { path: '',         component: HomeComponent,     title: 'ViajesMundo — Inicio' },
  { path: 'destinos', component: DestinosComponent, title: 'Destinos del Mundo' },
  { path: 'agencias', component: AgenciasComponent, title: 'Nuestros Agentes' },
  { path: 'contacto', component: ContactoComponent, title: 'Contacto' },
  { path: 'blog',     component: BlogComponent,     title: 'Blog de Viajes' },
  { path: 'precios',  component: PreciosComponent,  title: 'Planes y Precios' },
  { path: 'phishing', component: PhishingComponent, title: 'Seguridad en Internet' },
  { path: 'reservas', component: ReservasComponent, title: 'Sistema de Reservas' },
  { path: 'juego',    component: JuegoComponent,    title: 'Juego de Memoria' },
  { path: '**',       redirectTo: '' },
];
