import { Component } from '@angular/core';
import { ContenidoDestacadoComponent } from "./contenido-destacado/contenido-destacado.component";
import { NoticiasEventosComponent } from "./noticias-eventos/noticias-eventos.component";
import { CarruselCampoComponent, Slide } from './carrusel-campo/carrusel-campo.component';


@Component({
  selector: 'app-home',
  imports: [ContenidoDestacadoComponent, NoticiasEventosComponent, CarruselCampoComponent],
  templateUrl: './home.component.html',
})
export class HomeComponent {

  imagenesCarrusel: Slide[] = [
    {
      imagen: 'https://img.daisyui.com/images/stock/photo-1625726411847-8cbb60cc71e6.webp',
      titulo: 'Bienvenido a GeoCursos',
      descripcion: 'Cursos de Geología interactivos para todos',
    },
    {
      imagen: 'https://img.daisyui.com/images/stock/photo-1609621838510-5ad474b7d25d.webp',
      titulo: 'Explora el Mundo de la Geología',
      descripcion: 'Aprende desde lo básico hasta lo avanzado',
    },
    {
      imagen: 'https://img.daisyui.com/images/stock/photo-1414694762283-acccc27bca85.webp',
      titulo: 'Formación Práctica y Teórica',
      descripcion: 'Prepara tu futuro con conocimientos geológicos.',
    },
    {
      imagen: 'https://img.daisyui.com/images/stock/photo-1665553365602-b2fb8e5d1707.webp',
      titulo: 'Curso Práctico de Campo',
      descripcion: 'Experimenta la geología en el mundo real.',
    },
  ];

}
