import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { DataBindingComponent } from "./components/data-binding/data-binding.component";
import { FormulariosComponent } from "./components/formularios/formularios.component";
import { ComunicacionComponent } from "./components/comunicacion/comunicacion.component";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, DataBindingComponent, FormulariosComponent, ComunicacionComponent, RouterLink],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'angular17-practica';
}
