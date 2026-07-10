import { CurrencyPipe, DatePipe, TitleCasePipe } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MiPipePipe } from '../../pipes/mi-pipe.pipe';
import { RouterOutlet } from '@angular/router';


@Component({
  selector: 'app-data-binding',
  standalone: true,
  imports: [FormsModule, CurrencyPipe, TitleCasePipe, DatePipe, MiPipePipe, RouterOutlet],
  templateUrl: './data-binding.component.html',
  styleUrl: './data-binding.component.css'
})
export class DataBindingComponent {

  mensaje: string = "Saludos desde el componente data binding";

  isActive: boolean = true;

  listStyles = 'display: flex; padding: 8px';

  //control de flujo
  a: number = 0;
  b: number = 0;

  //uso de bucle
  futbolistas: string[] = ["Pele", "Messi", "Ronaldinho", "Cristiano Ronaldo"];

  //uso del switch
  listaRoles: string[] = ["Admin", "Usuario", "Editor"];
  valueSelected: string = '';

  carritoCompras = {
    valorPagar: 199.99, company: 'sasf company', fechaCompra: '2026-07-08'
  }

  mostrarMensaje(mensaje: string){
    alert(mensaje);
  }

 
}
