import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class VendaService {
  // Verifique se a porta no seu Swagger é exatamente 5218
  private apiUrl = 'http://localhost:5218/api/Vendas'; 

  constructor(private http: HttpClient) { }

  getVendas(): Observable<any[]> {
    // Adicionamos um log simples para ver no console se a chamada saiu
    console.log('Solicitando vendas para:', this.apiUrl);
    return this.http.get<any[]>(this.apiUrl);
  }
}