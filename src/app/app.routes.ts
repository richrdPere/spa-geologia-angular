import { Routes } from '@angular/router';
import { LayoutComponent } from './layout/layout/layout.component';



export const routes: Routes = [
  {
    path: '',
    component: LayoutComponent,
    children: [
      { path: '', redirectTo: 'home', pathMatch: 'full' },
      { path: 'home', loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent) },
      { path: 'about', loadComponent: () => import('./pages/about/about.component').then(m => m.AboutComponent) },
      {
        path: 'servicios',
        loadComponent: () => import('./pages/servicios/servicios.component').then(m => m.ServiciosComponent),

      },
      {
        path: 'servicio-detalle',
        loadComponent: () => import('./pages/servicios/detalles-servicio/detalles-servicio.component').then(m => m.DetallesServicioComponent)
      },
      { path: 'capacitaciones', loadComponent: () => import('./pages/capacitaciones/capacitaciones.component').then(m => m.CapacitacionesComponent) },
      { path: 'asesorias', loadComponent: () => import('./pages/asesorias/asesorias.component').then(m => m.AsesoriasComponent) },
      { path: 'blog', loadComponent: () => import('./pages/blog/blog.component').then(m => m.BlogComponent) },
      { path: 'contacto', loadComponent: () => import('./pages/contact/contact.component').then(m => m.ContactComponent) },
      { path: 'login', loadComponent: () => import('./pages/auth/login/login.component').then(m => m.LoginComponent) },
      { path: 'register', loadComponent: () => import('./pages/auth/register/register.component').then(m => m.RegisterComponent) },

    ],
  },
  { path: '**', redirectTo: 'home' }
];



// export const routes: Routes = [
//   {
//     path: '',
//     loadComponent: () =>
//       import('./pages/dashboard/dashboard.component')
//   },
//   {
//     path: 'nosotros',
//     loadComponent: () =>
//       import('./pages/about/about.component')
//   },
//   {
//     path: 'cursos',
//     loadComponent: () =>
//       import('./pages/courses/courses.component')
//   },
//   {
//     path: 'blog',
//     loadComponent: () =>
//       import('./pages/blog/blog.component')
//   },
//   {
//     path: 'contacto',
//     loadComponent: () =>
//       import('./pages/contact/contact.component')
//   },
//   // {
//   //   path: '/login',
//   //   component: Login
//   // }
//   { path: '**', redirectTo: '' }
// ];
