import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Estacion } from '../models/estacion.model';

@Injectable({ providedIn: 'root' })
export class EstacionService {
  private apiUrl = '/api/estaciones';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Estacion[]> {
    return this.http.get<Estacion[]>(this.apiUrl);
  }

  create(estacion: Estacion): Observable<Estacion> {
    return this.http.post<Estacion>(this.apiUrl, estacion);
  }

  update(id: number, estacion: Estacion): Observable<Estacion> {
    return this.http.put<Estacion>(`${this.apiUrl}/${id}`, estacion);
  }

  delete(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
