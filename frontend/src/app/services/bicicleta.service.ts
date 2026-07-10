import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Bicicleta } from '../models/bicicleta.model';

@Injectable({ providedIn: 'root' })
export class BicicletaService {
  private apiUrl = '/api/bicicletas';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Bicicleta[]> {
    return this.http.get<Bicicleta[]>(this.apiUrl);
  }

  create(bicicleta: Bicicleta): Observable<Bicicleta> {
    return this.http.post<Bicicleta>(this.apiUrl, bicicleta);
  }

  update(id: number, bicicleta: Bicicleta): Observable<Bicicleta> {
    return this.http.put<Bicicleta>(`${this.apiUrl}/${id}`, bicicleta);
  }

  delete(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
