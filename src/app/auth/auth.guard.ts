import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthserviceService } from '../service/authservice.service';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthserviceService);
  const router = inject(Router);

  if (authService.estaLogeado()) {
    const rolRequerido = route.data['rol'];
    if (authService.rolUsuario() === rolRequerido) {
      return true;
    } else {
      alert('No tienes permisos para acceder a esta ruta');
      router.navigate(['/login']);
      return false;
    }
  } else {
    alert('Debes iniciar sesión primero');
    router.navigate(['/login']);
    return false;
  }
};
