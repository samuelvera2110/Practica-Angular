import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthserviceService {

  estaLogeado = signal(false);
  rolUsuario = signal<'admin'|'usuario'|null>(null);

  login(rol: 'admin' | 'usuario') {
    this.estaLogeado.set(true);
    this.rolUsuario.set(rol);
  }

  logout() {
    this.estaLogeado.set(false);
    this.rolUsuario.set(null);
  }

}
