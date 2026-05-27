import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  templateUrl: './footer.html'
})
export class FooterComponent {
  anio = new Date().getFullYear();

  // Estado del newsletter
  newsletterEnviado = false;

  onNewsletter(e: Event): void {
    e.preventDefault();
    this.newsletterEnviado = true;
  }
}
