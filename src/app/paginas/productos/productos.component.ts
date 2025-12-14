import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../servicios/product.service';
import { CarritoService } from '../../servicios/carrito.service';
import { FavoritoService } from '../../servicios/favorito.service';
import { Productos } from '../../interface/Productos';

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './productos.component.html',
  styleUrls: ['./productos.component.css']
})
export class ProductosComponent implements OnInit {

  productos: Productos[] = [];
  cargando = true;
  error = '';
  favoritos: Set<number> = new Set();

  // 👉 Nuevo: categoría seleccionada para filtrar
  categoriaSeleccionada: string = '';

  get productosSinDescuento() {
    let filtrados = this.productos.filter(p => !p.descuento || p.descuento == 0);
    if (this.categoriaSeleccionada) {
      filtrados = filtrados.filter(p => p.categoria === this.categoriaSeleccionada);
    }
    return filtrados;
  }

  // 👉 Nuevo: lista única de categorías
  get categoriasDisponibles(): string[] {
    const categorias = this.productos.map(p => p.categoria);
    return Array.from(new Set(categorias)).filter(c => c); // filtra vacíos
  }

  productoSeleccionado: Productos | null = null;

  constructor(
    private productService: ProductService,
    private carritoService: CarritoService,
    private favoritoService: FavoritoService
  ) {}

  ngOnInit(): void {
    this.cargarProductos();
  }

  cargarProductos(): void {
    this.productService.obtenerProductos().subscribe({
      next: (res: Productos[]) => {
        this.productos = res;
        this.cargando = false;

        // Verificamos cuáles son favoritos
        this.productos.forEach(p => {
          this.favoritoService.esFavorito(p.id).subscribe({
            next: (esFav: boolean) => {
              if (esFav) this.favoritos.add(p.id);
            },
            error: err => {
              console.warn(`Error al verificar favorito para producto ${p.id}:`, err);
            }
          });
        });
      },
      error: (err) => {
        console.error('Error al cargar productos:', err);
        this.error = 'No se pudieron cargar los productos.';
        this.cargando = false;
      }
    });
  }

  agregarAlCarrito(producto: Productos): void {
    this.carritoService.agregarAlCarrito(producto).subscribe({
      next: () => console.log(`Producto ${producto.id} agregado al carrito`),
      error: err => console.error(`Error al agregar al carrito:`, err)
    });
  }

  toggleFavorito(producto: Productos): void {
    if (this.favoritos.has(producto.id)) {
      this.favoritoService.eliminarFavorito(producto.id).subscribe({
        next: () => {
          this.favoritos.delete(producto.id);
          console.log(`Producto ${producto.id} eliminado de favoritos`);
        },
        error: err => console.error(`Error al eliminar favorito:`, err)
      });
    } else {
      this.favoritoService.agregarFavorito(producto).subscribe({
        next: () => {
          this.favoritos.add(producto.id);
          console.log(`Producto ${producto.id} agregado a favoritos`);
        },
        error: err => console.error(`Error al agregar favorito:`, err)
      });
    }
  }

  verDetalle(producto: Productos): void {
    this.productoSeleccionado = producto;
  }

  volverAlCatalogo(): void {
    this.productoSeleccionado = null;
  }

  // 👉 Función para cambiar categoría seleccionada
  seleccionarCategoria(categoria: string) {
    this.categoriaSeleccionada = categoria;
  }
}
