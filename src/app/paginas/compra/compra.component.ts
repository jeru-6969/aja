import { Component, OnInit } from '@angular/core';
import { CarritoService } from '../../servicios/carrito.service';
import { CompraService } from '../../servicios/compra.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-compra',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './compra.component.html',
  styleUrls: ['./compra.component.css']
})
export class CompraComponent implements OnInit {

  productos: any[] = [];

  // ✅ Incluye método de pago
  datos = {
    direccion: '',
    telefono: '',
    metodo_pago: ''
  };

  subtotal = 0;
  envio = 12000;
  total = 0;
  mensaje = '';
  cargando = false;

  constructor(
    private carritoService: CarritoService,
    private compraService: CompraService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.carritoService.carrito$.subscribe(items => {
      this.productos = items;
      this.calcularTotales();
    });
  }

  calcularTotales() {
    this.subtotal = this.productos.reduce((acc, p) => {
      const precio = Number(p.precio_unitario) || 0;
      const cantidad = Number(p.cantidad) || 1;
      return acc + (precio * cantidad);
    }, 0);
    this.total = this.subtotal + this.envio;
  }

  finalizarCompra() {
    if (this.productos.length === 0) {
      this.mensaje = 'El carrito está vacío';
      return;
    }

    // ✅ Incluye método de pago en el envío
    const data = {
      direccion: this.datos.direccion,
      telefono: this.datos.telefono,
      metodo_pago: this.datos.metodo_pago
    };

    this.cargando = true;

    this.compraService.finalizarCompra(data).subscribe({
      next: res => {
        this.mensaje = 'Compra realizada con éxito';
        this.carritoService.vaciarCarrito().subscribe();
        setTimeout(() => {
          this.router.navigate(['/ticket', res.id_compra]);
        }, 1000);
      },
      error: err => {
        console.error(err);
        this.mensaje = 'Error al procesar compra.';
        this.cargando = false;
      }
    });
  }
}
