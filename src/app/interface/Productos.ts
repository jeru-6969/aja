export interface Productos {
  id: number;
  nombre: string;
  descripcion: string;
  precio: number;
  categoria: string;
  material: string;
  dimensiones: string;
  stock: number;
  descuento?: number;
  disponibilidad: boolean;
  fechaIngreso: Date;
  destacado: boolean;
  imagen: string;
  creado: Date;
}
