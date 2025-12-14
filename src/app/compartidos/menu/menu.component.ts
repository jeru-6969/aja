import { Component, OnInit, HostListener } from '@angular/core';
import { RouterModule, Router, NavigationEnd } from '@angular/router';
import { CommonModule } from '@angular/common';
import { CarritoService } from '../../servicios/carrito.service';
import { AuthService } from '../../servicios/auth.service';
import { filter } from 'rxjs/operators';

// IMPORTS DE ANGULAR MATERIAL PARA EL MENÚ
import { MatMenuModule } from '@angular/material/menu';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [
    RouterModule,
    CommonModule,
    MatMenuModule,
    MatButtonModule
  ],
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.css']
})
export class MenuComponent implements OnInit {

  cantidadProductos: number = 0;
  modoOscuroActivado = false;
  usuario: any = null;
  isScrolled: boolean = false;

  constructor(
    private carritoService: CarritoService,
    public authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Usuario inicial
    this.usuario = this.authService.getUsuario();

    // Si hay sesión → cargar carrito
    if (this.authService.isLoggedIn()) {
      this.carritoService.cargarCarrito();
    }

    // Suscripción al carrito
    this.carritoService.carrito$.subscribe({
      next: productos => {
        this.cantidadProductos = productos.reduce(
          (acc, item) => acc + Number(item.cantidad || 1),
          0
        );
      }
    });

    // Evento de login
    if (this.authService.loginEvent) {
      this.authService.loginEvent.subscribe(() => {
        this.usuario = this.authService.getUsuario();
        this.carritoService.cargarCarrito();
      });
    }

    // Estado inicial modo oscuro
    this.modoOscuroActivado = localStorage.getItem('modoOscuro') === 'true';
    this.aplicarModoOscuro();

    // Estado inicial navbar
    this.checkNavbarState();

    // Escuchar navegación
    this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe(() => this.checkNavbarState());
  }

  alternarModoOscuro() {
    this.modoOscuroActivado = !this.modoOscuroActivado;
    localStorage.setItem('modoOscuro', String(this.modoOscuroActivado));
    this.aplicarModoOscuro();
  }

  private aplicarModoOscuro() {
    document.body.classList.toggle('dark-mode', this.modoOscuroActivado);
  }

  logout() {
    this.authService.logout();
    this.usuario = null;
    this.cantidadProductos = 0;
    this.router.navigate(['/inicio']);
  }

  // Ajustes (por ahora no hace nada, como pediste)
  abrirAjustes() {
    console.log("Abrir ajustes (lo configuramos después)");
  }

  checkNavbarState() {
    const scrollPosition = window.scrollY;
    const currentUrl = this.router.url;

    if (currentUrl === '/inicio' || currentUrl === '/') {
      this.isScrolled = scrollPosition > 50;
    } else {
      this.isScrolled = true;
    }
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.checkNavbarState();
  }
}
