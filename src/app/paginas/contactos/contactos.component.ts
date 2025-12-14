import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contactos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contactos.component.html',
  styleUrls: ['./contactos.component.css']
})
export class ContactosComponent {

  nombre: string = '';
  email: string = '';
  mensaje: string = '';
  mensajeEnviado: boolean = false;

  errores = {
    nombre: '',
    email: '',
    mensaje: ''
  };

  enviarMensaje() {
    this.errores = { nombre: '', email: '', mensaje: '' };
    let valido = true;

    // Validación nombre
    if (!this.nombre.trim()) {
      this.errores.nombre = 'El nombre es obligatorio';
      valido = false;
    }

    // Validación email
    if (!this.email.trim()) {
      this.errores.email = 'El email es obligatorio';
      valido = false;
    } else if (!/^\S+@\S+\.\S+$/.test(this.email)) {
      this.errores.email = 'El email no es válido';
      valido = false;
    }

    // Validación mensaje
    if (!this.mensaje.trim()) {
      this.errores.mensaje = 'El mensaje es obligatorio';
      valido = false;
    }

    if (!valido) return; // Si hay error, no enviar

    // Mostrar aviso
    this.mensajeEnviado = true;

    // Limpiar formulario
    this.nombre = '';
    this.email = '';
    this.mensaje = '';

    setTimeout(() => {
      this.mensajeEnviado = false;
    }, 3000);
  }
}
