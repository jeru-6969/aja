import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Productos } from '../../interface/Productos';
import { ProductService } from '../../servicios/product.service';
import { FavoritoService } from '../../servicios/favorito.service';
import { CarritoService } from '../../servicios/carrito.service';

@Component({
  selector: 'app-termos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './termos.component.html',
  styleUrls: ['./termos.component.css']
})
export class TermosComponent implements OnInit {

  productos: Productos[] = [];
  favoritos: Set<number> = new Set();
  cargando = true;
  error = '';
  productoSeleccionado: Productos | null = null;

  // Filtrado por categorías
  categoriaSeleccionada: string = '';

  get productosFiltrados(): Productos[] {
    let filtrados = this.productos;
    if (this.categoriaSeleccionada) {
      filtrados = filtrados.filter(p => p.categoria === this.categoriaSeleccionada);
    }
    return filtrados;
  }

  get categoriasDisponibles(): string[] {
    const categorias = this.productos.map(p => p.categoria);
    return Array.from(new Set(categorias)).filter(c => c);
  }

  constructor(
    private productoService: ProductService,
    private carritoService: CarritoService,
    private favoritoService: FavoritoService
  ) {}

  ngOnInit(): void {
    this.cargarTermos();
  }

  cargarTermos(): void {
    this.productoService.obtenerProductos().subscribe({
      next: (res: Productos[]) => {
        const todos = Array.isArray(res) ? res : [];
        this.productos = todos.filter(p => Number(p.destacado) === 1);
        this.cargando = false;

        this.productos.forEach(p => {
          if (p.id) {
            this.favoritoService.esFavorito(p.id).subscribe({
              next: esFav => { if (esFav) this.favoritos.add(p.id); },
              error: err => console.warn('Error fav:', err)
            });
          }
        });
      },
      error: err => {
        console.error('Error al cargar termos:', err);
        this.error = 'No se pudieron cargar los termos.';
        this.cargando = false;
      }
    });
  }

  verDetalle(producto: Productos): void {
    this.productoSeleccionado = producto;
  }

  volverAlCatalogo(): void {
    this.productoSeleccionado = null;
  }

  agregarAlCarrito(producto: Productos): void {
    this.carritoService.agregarAlCarrito(producto).subscribe({
      next: () => console.log(`Producto ${producto.id} agregado al carrito`),
      error: err => console.error('Error al agregar al carrito:', err)
    });
  }

  toggleFavorito(producto: Productos): void {
    if (!producto.id) return;

    if (this.favoritos.has(producto.id)) {
      this.favoritoService.eliminarFavorito(producto.id).subscribe({
        next: () => this.favoritos.delete(producto.id),
        error: err => console.error('Error al eliminar favorito:', err)
      });
    } else {
      this.favoritoService.agregarFavorito(producto).subscribe({
        next: () => this.favoritos.add(producto.id),
        error: err => console.error('Error al agregar favorito:', err)
      });
    }
  }

  seleccionarCategoria(categoria: string) {
    this.categoriaSeleccionada = categoria;
  }
}
