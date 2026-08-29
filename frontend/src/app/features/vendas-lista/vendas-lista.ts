import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
selector: 'app-vendas-lista',
standalone: true,
imports: [CommonModule, HttpClientModule],
templateUrl: './vendas-lista.html',
styleUrl: './vendas-lista.scss'
})
export class VendasListaComponent implements OnInit {
vendas: any[] = [];
carregando: boolean = true;

constructor(private http: HttpClient, private cdr: ChangeDetectorRef) {}

ngOnInit(): void {
this.http.get('http://localhost:5218/api/Vendas').subscribe({
next: (dados: any) => {
this.vendas = [...dados];
this.carregando = false;
this.cdr.detectChanges();
console.log('Dados enviados para a tela:', this.vendas);
},
error: (err) => {
this.carregando = false;
this.cdr.detectChanges();
console.error('Erro:', err);
}
});
}
}