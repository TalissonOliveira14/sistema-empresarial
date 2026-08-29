import { Component, OnInit, inject } from '@angular/core'; // Adicione isso
import { CommonModule } from '@angular/common'; // Adicione isso para usar pipes e diretivas
import { HttpClient } from '@angular/common/http'; // Para buscar dados do .NET

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  private http = inject(HttpClient);
  public data: any;

  ngOnInit(): void {
    this.http.get('http://localhost:5000/api/dashboard/summary')
      .subscribe(res => this.data = res);
  }
}