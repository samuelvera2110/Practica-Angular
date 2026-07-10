import { Component } from '@angular/core';

@Component({
  selector: 'app-componente-hijo',
  standalone: true,
  imports: [],
  templateUrl: './componente-hijo.component.html',
  styleUrl: './componente-hijo.component.css'
})
export class ComponenteHijoComponent {

  contador: number = 0;

  incrementarContador() {
    this.contador++;
  }

}
