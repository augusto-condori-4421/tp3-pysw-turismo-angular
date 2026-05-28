import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contacto',
  imports: [FormsModule],
  templateUrl: './contacto.html'
})
export class ContactoComponent {
  form = {
    nombre: '',
    apellido: '',
    email: '',
    telefono: '',
    destino: '',
    viajeros: '',
    mensaje: '',
    terminos: false
  };

  enviado = signal(false);
  submitted = signal(false);

  onSubmit(): void {
    this.submitted.set(true);
    if (!this.form.nombre || !this.form.apellido || !this.form.email || !this.form.mensaje || !this.form.terminos) return;
    this.enviado.set(true);
  }
}
