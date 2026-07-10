import { Component, ViewChild } from '@angular/core';
import { ComponenteHijoComponent } from '../componente-hijo/componente-hijo.component';

@Component({
  selector: 'app-componente-padre',
  standalone: true,
  imports: [ComponenteHijoComponent],
  templateUrl: './componente-padre.component.html',
  styleUrl: './componente-padre.component.css'
})
export class ComponentePadreComponent {
  @ViewChild(ComponenteHijoComponent) componenteHijo!: ComponenteHijoComponent;

  sumar(){
    this.componenteHijo.incrementarContador();
  }
}
