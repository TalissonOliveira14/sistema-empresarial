import { Routes } from '@angular/router';
// Importação corrigida:
import { VendasListaComponent } from './features/vendas-lista/vendas-lista';

export const routes: Routes = [
    // Rota para o seu novo componente
    { path: 'vendas', component: VendasListaComponent },
    
    // Rota padrão (se você quiser que ele abra direto nas vendas por enquanto)
    { path: '', redirectTo: 'vendas', pathMatch: 'full' }
];