import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Productos } from '../interface/Productos';

@Injectable({
  providedIn: 'root'
})
export class FavoritoService {

private apiUrl = 'http://localhost/api_proyecto/public/favoritos';


  constructor(private http: HttpClient) {}

  // ✅ Headers con token para autenticación
  private getAuthHeaders(json: boolean = true): HttpHeaders {
    const token = (typeof localStorage !== 'undefined')
      ? localStorage.getItem('token') || ''
      : '';

    const headers: any = { Authorization: `Bearer ${token}` };
    if (json) headers['Content-Type'] = 'application/json';

    return new HttpHeaders(headers);
  }

  // ✅ Obtener todos los favoritos del usuario
  obtenerFavoritos(): Observable<Productos[]> {
    return this.http.get<Productos[]>(`${this.apiUrl}`, {
      headers: this.getAuthHeaders()
    });
  }

  // ✅ Consultar si un producto es favorito
  // Se adapta tanto si el backend devuelve true/false plano
  // como si devuelve { esFavorito: true }
  esFavorito(idProducto: number): Observable<boolean> {
    return this.http.get<any>(`${this.apiUrl}/verificar/${idProducto}`, {
      headers: this.getAuthHeaders()
    }).pipe(
      map(res => {
        if (typeof res === 'boolean') return res;
        if (res && typeof res.esFavorito !== 'undefined') return !!res.esFavorito;
        return false;
      })
    );
  }

  // ✅ Agregar un producto a favoritos
  agregarFavorito(producto: Productos): Observable<any> {
    const body = { id_producto: producto.id };
    return this.http.post(`${this.apiUrl}/agregar`, body, {
      headers: this.getAuthHeaders()
    });
  }

  // ✅ Eliminar un producto de favoritos
  eliminarFavorito(idProducto: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/eliminar/${idProducto}`, {
      headers: this.getAuthHeaders()
    });
  }

  // ✅ Vaciar todos los favoritos (si tu backend lo permite)
  vaciarFavoritos(): Observable<any> {
    return this.http.delete(`${this.apiUrl}/vaciar`, {
      headers: this.getAuthHeaders()
    });
  }
}
