import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../servicios/product.service';
import { CarritoService } from '../../servicios/carrito.service';

@Component({
  selector: 'app-ofertas',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './ofertas.component.html',
  styleUrls: ['./ofertas.component.css']
})
export class OfertasComponent implements OnInit {

  ofertas: any[] = [];
  cargando = false;
  error: string | null = null;

  favoritos: Set<number> = new Set();

  // ⭐ Filtrado por categoría
  categoriaSeleccionada: string = '';

  // ⭐ Necesario para abrir detalle
  productoSeleccionado: any = null;

  constructor(
    private productService: ProductService,
    private carritoService: CarritoService
  ) {}

  ngOnInit(): void {
    this.cargarOfertas();
  }

  cargarOfertas() {
    this.cargando = true;
    this.productService.obtenerOfertas().subscribe({
      next: (res) => {
        this.ofertas = res;
        this.cargando = false;
      },
      error: (err) => {
        this.error = 'Error cargando ofertas';
        console.error(err);
        this.cargando = false;
      }
    });
  }

  agregarAlCarrito(oferta: any) {
    if (!oferta?.id) return;

    this.carritoService.agregarAlCarrito(oferta).subscribe({
      error: () => {
        alert('Error al agregar el producto');
      }
    });
  }

  toggleFavorito(oferta: any) {
    if (this.favoritos.has(oferta.id)) {
      this.favoritos.delete(oferta.id);
    } else {
      this.favoritos.add(oferta.id);
    }
  }

  // ⭐ Filtrado por categoría
  get ofertasFiltradas() {
    let filtradas = this.ofertas;
    if (this.categoriaSeleccionada) {
      filtradas = filtradas.filter(o => o.categoria === this.categoriaSeleccionada);
    }
    return filtradas;
  }

  get categoriasDisponibles(): string[] {
    const categorias = this.ofertas.map(o => o.categoria);
    return Array.from(new Set(categorias)).filter(c => c); // filtra vacíos
  }

  seleccionarCategoria(categoria: string) {
    this.categoriaSeleccionada = categoria;
  }

  // ⭐ Abrir detalle
  verDetalle(oferta: any) {
    this.productoSeleccionado = oferta;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ⭐ Volver atrás
  volverAlCatalogo() {
    this.productoSeleccionado = null;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
