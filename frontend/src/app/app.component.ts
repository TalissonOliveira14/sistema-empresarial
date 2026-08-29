import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router'; // <-- Adicione esta linha

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet], // <-- Adicione o RouterOutlet aqui na lista de imports
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'meu-projeto-pro';
}