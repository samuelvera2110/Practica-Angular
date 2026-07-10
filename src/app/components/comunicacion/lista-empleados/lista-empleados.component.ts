import { Component, EventEmitter, Input, output, Output } from '@angular/core';
import { Empleado } from '../interface/empleado';

@Component({
  selector: 'app-lista-empleados',
  standalone: true,
  imports: [],
  templateUrl: './lista-empleados.component.html',
  styleUrl: './lista-empleados.component.css'
})
export class ListaEmpleadosComponent {
  @Input() 
  empleados: Empleado[] = [];

  /*@Output()
  empleadoSeleccionado: EventEmitter<Empleado> = new EventEmitter<Empleado>();*/

  empleadoSeleccionado = output<Empleado>();

  seleccionaEmpleado(emp: Empleado){
    this.empleadoSeleccionado.emit(emp);
  }

}
