import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FavoritoService } from '../../servicios/favorito.service';
import { CarritoService } from '../../servicios/carrito.service';

@Component({
  selector: 'app-favoritos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './favoritos.component.html',
  styleUrls: ['./favoritos.component.css']
})
export class FavoritosComponent implements OnInit {

  favoritos: any[] = [];
  cargandoFavoritos: boolean = false;   // 🔄 estado de carga
  errorFavoritos: string | null = null; // ❌ estado de error

  constructor(
    private favoritoService: FavoritoService,
    private carritoService: CarritoService
  ) {}

  ngOnInit(): void {
    this.cargarFavoritos();
  }

  cargarFavoritos(): void {
    this.cargandoFavoritos = true;
    this.errorFavoritos = null;

    this.favoritoService.obtenerFavoritos().subscribe({
      next: (items: any[]) => {
        this.favoritos = items || [];
        this.cargandoFavoritos = false;
      },
      error: (err) => {
        console.error('❌ Error al cargar favoritos:', err);
        this.favoritos = [];
        this.errorFavoritos = 'No se pudieron cargar los favoritos. Intenta nuevamente.';
        this.cargandoFavoritos = false;
      }
    });
  }

  eliminar(idProducto: number): void {
    if (!idProducto) {
      console.warn('⚠️ ID de producto indefinido al eliminar favorito');
      return;
    }

    this.favoritoService.eliminarFavorito(idProducto).subscribe({
      next: () => {
        console.log(`✅ Producto ${idProducto} eliminado de favoritos`);
        this.cargarFavoritos(); // recarga la lista
      },
      error: err => {
        console.error(`❌ Error al eliminar favorito:`, err);
        this.errorFavoritos = 'Error al eliminar el producto de favoritos.';
      }
    });
  }

  vaciarFavoritos(): void {
    this.favoritoService.vaciarFavoritos().subscribe({
      next: () => {
        this.favoritos = [];
        console.log('✅ Favoritos vaciados');
      },
      error: err => {
        console.error('❌ Error al vaciar favoritos:', err);
        this.errorFavoritos = 'Error al vaciar la lista de favoritos.';
      }
    });
  }

  agregarAlCarrito(producto: any): void {
    if (!producto?.id) {
      console.warn('⚠️ Producto indefinido al agregar al carrito');
      return;
    }

    this.carritoService.agregarAlCarrito(producto).subscribe({
      next: () => {
        console.log(`✅ Producto ${producto.id} agregado al carrito desde favoritos`);
      },
      error: (err) => {
        console.error('❌ Error al agregar al carrito:', err);
        this.errorFavoritos = 'Error al agregar el producto al carrito.';
      }
    });
  }
}
