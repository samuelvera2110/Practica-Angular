import { Component } from '@angular/core';
import { ListaEmpleadosComponent } from "./lista-empleados/lista-empleados.component";
import { Empleado } from './interface/empleado';
import { ComponentePadreComponent } from "./componente-padre/componente-padre.component";

@Component({
  selector: 'app-comunicacion',
  standalone: true,
  imports: [ListaEmpleadosComponent, ComponentePadreComponent],
  templateUrl: './comunicacion.component.html',
  styleUrl: './comunicacion.component.css'
})
export class ComunicacionComponent {

  listaEmpleados = [
    { id: 1, nombre: 'Juan', salario: 600.00 },
    { id: 2, nombre: 'María', salario: 600.00 },
    { id: 3, nombre: 'Pedro', salario: 550.00 },
    { id: 4, nombre: 'Ana', salario: 700.00 }
  ];

  empleadoSeleccionado: Empleado = { id: 0, nombre: '', salario: 0.00 };

  cargarEmpleado(emp: Empleado){
    this.empleadoSeleccionado = emp;
  }

}
