import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthserviceService } from '../service/authservice.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, RouterModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  form: FormGroup;

  constructor(private fb: FormBuilder, private auth: AuthserviceService, private router: Router) {
    this.form = this.fb.group({
      rol: ['user']
    });
  }

  onLogin() {
    const rol = this.form.value.rol;
    this.auth.login(rol);
    this.router.navigate([rol]); // redirige a la ruta según el rol
  }
}
