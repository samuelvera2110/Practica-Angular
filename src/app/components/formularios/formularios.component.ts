import { JsonPipe, KeyValuePipe, NgClass } from '@angular/common';
import { Component, inject } from '@angular/core';
import { AbstractControl, FormBuilder, FormControl, FormGroup, ReactiveFormsModule, ValidationErrors, Validators, FormArray } from '@angular/forms';

@Component({
  selector: 'app-formularios',
  standalone: true,
  imports: [ReactiveFormsModule, JsonPipe, NgClass, KeyValuePipe],
  templateUrl: './formularios.component.html',
  styleUrl: './formularios.component.css'
})
export class FormulariosComponent {

  //clase que contiene la logica interna compartida para los componentes
  formBuilder: FormBuilder = inject(FormBuilder);

  bioSection = this.formBuilder.group({
    firstName: ['', [Validators.required, this.onlyLettersValidator]],

    email: ['', [
      Validators.required,
      Validators.email
    ]],

    age: [18, [
      Validators.required,
      Validators.min(18),
      Validators.max(99)]],

    telefonos: this.formBuilder.array([]),
    /*email: ['', Validators.email],
    address: this.formBuilder.group({
      street: [''],
      city: ['']
    })*/
  });   

  addTelefono(){
    const { telefonos } = this.bioSection.controls;
    telefonos.push(this.formBuilder.control('', [Validators.required, Validators.pattern(/^\d{10}$/)]));
  }

  //uso de forma reactiva
  /*bioSection = new FormGroup({
    firstName: new FormControl<string>(''),
    lastName: new FormControl<string>(''),
    age: new FormControl<number>(0)
  });

  public imprimeDatos(){
    console.log(this.bioSection.value);
  }*/

  //Definicion de un custom validator para el campo de nombre
  onlyLettersValidator(control: AbstractControl): ValidationErrors | null{
    const value = control.value;
    const regex = /^[A-Za-z]+$/;

    if(value.length > 0 && regex.test(value)){
      return null;
    }
    return { onlyLetters: true };
  }

  imprimeDatos() {
    console.log(this.bioSection.value);
  }

}
