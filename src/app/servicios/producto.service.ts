import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Productos } from '../interface/Productos';

@Injectable({
  providedIn: 'root'
})
export class ProductoService {
  private productosSubject = new BehaviorSubject<{ producto: Productos; cantidad: number }[]>(
    this.cargarCarrito()
  );

  carrito$ = this.productosSubject.asObservable();

  agregarAlCarrito(producto: Productos) {
    const productos = this.productosSubject.getValue();
    const encontrado = productos.find(p => p.producto.id === producto.id);

    if (encontrado) {
      encontrado.cantidad++;
    } else {
      productos.push({ producto, cantidad: 1 });
    }

    this.actualizarCarrito(productos);
  }

  eliminarDelCarrito(productoId: number) {
    const productos = this.productosSubject.getValue().filter(p => p.producto.id !== productoId);
    this.actualizarCarrito(productos);
  }

  vaciarCarrito() {
    this.actualizarCarrito([]);
  }

  actualizarCantidad(productoId: number, nuevaCantidad: number) {
    const productos = this.productosSubject.getValue().map(item => {
      if (item.producto.id === productoId) {
        return { ...item, cantidad: nuevaCantidad };
      }
      return item;
    });

    this.actualizarCarrito(productos);
  }

  obtenerProductos(): { producto: Productos; cantidad: number }[] {
    return this.productosSubject.getValue();
  }

  obtenerTotal(): number {
    const productos = this.productosSubject.getValue();
    return productos.reduce((total, item) => total + item.producto.precio * item.cantidad, 0);
  }

  obtenerCantidadTotal(): number {
    const productos = this.productosSubject.getValue();
    return productos.reduce((total, item) => total + item.cantidad, 0);
  }

  private actualizarCarrito(productos: { producto: Productos; cantidad: number }[]) {
    if (typeof window !== 'undefined') {
      localStorage.setItem('carrito', JSON.stringify(productos));
    }
    this.productosSubject.next(productos);
  }

  private cargarCarrito(): { producto: Productos; cantidad: number }[] {
    if (typeof window !== 'undefined') {
      try {
        return JSON.parse(localStorage.getItem('carrito') || '[]');
      } catch {
        return [];
      }
    }
    return [];
  }
}
