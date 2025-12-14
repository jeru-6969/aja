import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';

import { Productos } from '../../interface/Productos';
import { ProductService } from '../../servicios/product.service';
import { FavoritoService } from '../../servicios/favorito.service';

@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatCardModule, RouterModule],
  templateUrl: './inicio.component.html',
  styleUrls: ['./inicio.component.css']
})
export class InicioComponent implements OnInit {

  productos: Productos[] = [];
  favoritos: Set<number> = new Set();
  carritoIds: number[] = [];
  cargando = true;
  error = '';
  productoSeleccionado: Productos | null = null;

  constructor(
    private productoService: ProductService,
    private favoritoService: FavoritoService
  ) {}

  ngOnInit(): void {
    this.cargarInicio();

    if (this.productoService.carrito$) {
      this.productoService.carrito$.subscribe(items => {
        this.carritoIds = items.map(p => p.producto.id);
      });
    }
  }

  cargarInicio(): void {
    this.productoService.obtenerProductos().subscribe({
      next: (res: Productos[]) => {
        this.productos = Array.isArray(res) ? res : [];
        this.cargando = false;

        // Verificar favoritos desde backend
        this.verificarFavoritos();
      },
      error: err => {
        console.error('Error al cargar productos de inicio:', err);
        this.error = 'No se pudieron cargar los productos.';
        this.cargando = false;
      }
    });
  }

  // ✅ Separado para trazabilidad
  verificarFavoritos(): void {
    this.productos.forEach(p => {
      if (p?.id != null) {
        this.favoritoService.esFavorito(p.id).subscribe({
          next: (esFav: boolean) => {
            if (esFav) this.favoritos.add(p.id);
          },
          error: err => {
            console.warn(`Error al verificar favorito para producto ${p.id}:`, err);
          }
        });
      }
    });
  }

  verDetalle(producto: Productos): void {
    this.productoSeleccionado = producto;
  }

  agregarAlCarrito(producto: Productos): void {
    if (!producto?.id) return;

    this.productoService.agregarAlCarrito(producto).subscribe({
      next: () => console.log(`Producto ${producto.id} agregado al carrito`),
      error: err => console.error(`Error al agregar al carrito:`, err)
    });
  }

  toggleFavorito(producto: Productos): void {
    if (!producto?.id) return;

    const id = producto.id;

    if (this.favoritos.has(id)) {
      this.favoritoService.eliminarFavorito(id).subscribe({
        next: () => {
          this.favoritos.delete(id);
          console.log(`Producto ${id} eliminado de favoritos`);
        },
        error: err => console.error(`Error al eliminar favorito:`, err)
      });
    } else {
      this.favoritoService.agregarFavorito(producto).subscribe({
        next: () => {
          this.favoritos.add(id);
          console.log(`Producto ${id} agregado a favoritos`);
        },
        error: err => console.error(`Error al agregar favorito:`, err)
      });
    }
  }
}
