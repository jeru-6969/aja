import { Routes } from '@angular/router';

import { InicioComponent } from './paginas/inicio/inicio.component';
import { OfertasComponent } from './paginas/ofertas/ofertas.component';
import { ContactosComponent } from './paginas/contactos/contactos.component';
import { ProductosComponent } from './paginas/productos/productos.component';
import { TermosComponent } from './paginas/novedades/termos.component';
import { CarritoComponent } from './compartidos/carrito/carrito.component';
import { FavoritosComponent } from './compartidos/favoritos/favoritos.component';
import { ComprasComponent } from './paginas/compras/compras.component';
import { CompraComponent } from './paginas/compra/compra.component';
import { InicioSesionComponent } from './auth/inicio-sesion/inicio-sesion.component';
import { RegistroComponent } from './auth/registro/registro.component';
import { AdminComponent } from './paginas/admin/admin.component';
import { AdminGuard } from './guards/admin.guard';
import { QuienesComponent } from './paginas/quienes/quienes.component';

export const routes: Routes = [

  // Página de inicio
  { path: 'inicio', component: InicioComponent },

  // Productos y ofertas
  { path: 'productos', component: ProductosComponent },
  { path: 'ofertas', component: OfertasComponent },
  { path: 'novedades', component: TermosComponent },

  // Contacto institucional
  { path: 'contactos', component: ContactosComponent },
  { path: 'quienes', component: QuienesComponent },


  // Carrito y favoritos del usuario
  { path: 'carrito', component: CarritoComponent },
  { path: 'favoritos', component: FavoritosComponent },

  // Compras y confirmación
  { path: 'compras', component: ComprasComponent },
  { path: 'compra', component: CompraComponent },

  // Ticket con lazy loading
  {
    path: 'ticket/:id',
    loadComponent: () =>
      import('./paginas/ticket/ticket.component')
        .then(m => m.TicketComponent)
  },

  // Autenticación
  { path: 'iniciosesion', component: InicioSesionComponent },
  { path: 'registro', component: RegistroComponent },

  // Panel de administración (protegido)
  {
    path: 'admin',
    component: AdminComponent,
    canActivate: [AdminGuard]
  },

  // Redirección por defecto
  { path: '', redirectTo: 'inicio', pathMatch: 'full' },

  // Ruta comodín
  { path: '**', redirectTo: 'inicio' },
];
