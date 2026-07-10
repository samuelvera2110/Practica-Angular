import { Routes } from '@angular/router';
import { authGuard } from './auth/auth.guard';
import { LoginComponent } from './login/login.component';

export const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./homepage/homepage.component').then(c => c.HomepageComponent)
    },
    {
        path: 'login',
        component: LoginComponent
    },
    {
        path: 'databinding', 
        loadComponent: () => import('./components/data-binding/data-binding.component').then(c => c.DataBindingComponent),
        canActivate: 
        [authGuard],
        data: 
        {
            rol: 'admin'
        },
        children: 
        [
            {
                path: 'hola',
                loadComponent: () => import('./components/data-binding/hola/hola.component').then(c => c.HolaComponent)
            }
        ]
    },
    {
        path: 'formularios',
        loadComponent: () => import('./components/formularios/formularios.component').then(c => c.FormulariosComponent)
    },
    {
        path: 'comunicacion',
        loadComponent: () => import('./components/comunicacion/comunicacion.component').then(c => c.ComunicacionComponent)
    },
    {
        path: '**',
        loadComponent: () => import('./homepage/homepage.component').then(c => c.HomepageComponent)
    }
];
