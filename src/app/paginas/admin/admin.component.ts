import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ProductService } from '../../servicios/product.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.css']
})
export class AdminComponent implements OnInit {

  productos: any[] = [];
  formulario!: FormGroup;
  editando = false;
  productoActual: any = null;
  imagenPrevia: string | null = null;
  archivoImagen: File | null = null;
  mostrarAdicionales: boolean = false;

  constructor(private productService: ProductService, private fb: FormBuilder) {}

  ngOnInit(): void {
    this.crearFormulario();
    this.cargarProductos();
  }

  crearFormulario() {
    this.formulario = this.fb.group({
      nombre: ['', Validators.required],
      descripcion: ['', Validators.required],
      categoria: ['', Validators.required],
      precio: [0, [Validators.required, Validators.min(1)]],
      stock: [0, Validators.required],
      imagen: [''],

      /* Opcionales (únicos que quedan) */
      material: [''],
      dimensiones: [''],
      descuento: [0],
      disponibilidad: [true],
      destacado: [false],
    });
  }

  cargarProductos() {
    this.productService.obtenerProductos().subscribe({
      next: res => this.productos = res,
      error: err => console.error('Error cargando productos', err)
    });
  }

  onFileChange(event: any) {
    const file = event.target.files[0];
    if (!file) return;
    this.archivoImagen = file;

    const reader = new FileReader();
    reader.onload = () => this.imagenPrevia = reader.result as string;
    reader.readAsDataURL(file);
  }

  guardar() {
    const formData = this.buildFormData();

    if (this.archivoImagen) formData.append("imagen", this.archivoImagen);

    if (this.editando) {
      this.productService.actualizarProducto(this.productoActual.id, formData).subscribe({
        next: () => {
          alert("Producto actualizado");
          this.reset();
          this.cargarProductos();
        },
        error: err => console.error("Error actualizando producto", err)
      });
    } else {
      this.productService.crearProducto(formData).subscribe({
        next: () => {
          alert("Producto creado");
          this.reset();
          this.cargarProductos();
        },
        error: () => alert("Error al crear producto")
      });
    }
  }

  private buildFormData(): FormData {
    const formData = new FormData();

    Object.keys(this.formulario.value).forEach(key => {
      let value = this.formulario.value[key];

      if (key === 'descuento') value = Number(value) || 0;
      if (key === 'disponibilidad' || key === 'destacado') value = value ? 1 : 0;

      if (value !== null && String(value).trim() !== '')
        formData.append(key, value);
    });

    return formData;
  }

  editar(producto: any) {
    this.editando = true;
    this.productoActual = producto;
    this.formulario.patchValue(producto);
    this.imagenPrevia = producto.imagen
      ? `http://localhost/api_proyecto/public/uploads/${producto.imagen}`
      : null;
  }

  eliminar(id: number) {
    if (!confirm("¿Seguro de eliminar este producto?")) return;

    this.productService.eliminarProducto(id).subscribe({
      next: () => {
        alert("Producto eliminado");
        this.cargarProductos();
      },
      error: () => alert("Error eliminando producto")
    });
  }

  reset() {
    this.formulario.reset({
      disponibilidad: true,
      destacado: false
    });
    this.editando = false;
    this.productoActual = null;
    this.imagenPrevia = null;
    this.archivoImagen = null;
    this.mostrarAdicionales = false;
  }

  toggleAdicionales() {
    this.mostrarAdicionales = !this.mostrarAdicionales;
  }
}
