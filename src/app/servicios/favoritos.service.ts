import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class FavoritoService {

  private apiUrl = 'http://localhost/api_proyecto/public/favoritos';

  constructor(private http: HttpClient) {}

  // ✅ Obtener favoritos del usuario
  obtenerFavoritos(): Observable<any> {
    return this.http.get(this.apiUrl, {
      headers: this.getAuthHeaders()
    });
  }

  // ✅ Agregar producto a favoritos
  agregarFavorito(productoId: number): Observable<any> {
    return this.http.post(`${this.apiUrl}/agregar`, { productoId }, {
      headers: this.getAuthHeaders()
    });
  }

  // ✅ Eliminar producto de favoritos
  eliminarFavorito(productoId: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/eliminar/${productoId}`, {
      headers: this.getAuthHeaders()
    });
  }

  // ✅ Verificar si un producto está en favoritos
  verificarFavorito(productoId: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/verificar/${productoId}`, {
      headers: this.getAuthHeaders()
    });
  }

  // ✅ Headers con token y Content-Type
  private getAuthHeaders(): HttpHeaders {
    const token = localStorage.getItem('token') || '';
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    });
  }
}
