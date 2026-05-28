import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-phishing',
  imports: [RouterLink],
  templateUrl: './phishing.html'
})
export class PhishingComponent {
  mostrarAlerta = true;

  onSubmit(e: Event): void {
    e.preventDefault();
    alert('En un sitio de phishing real, tus credenciales serían enviadas al atacante.');
    window.location.href = '/';
  }
}
