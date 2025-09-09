import { Component } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { RouterOutlet } from '@angular/router';

interface MenuServicios {
  title: string;
  description: string;
  route: string;
  image_url: string;
}

@Component({
  selector: 'app-servicios',
  imports: [RouterLink, RouterOutlet],
  templateUrl: './servicios.component.html',
})
export class ServiciosComponent {
  constructor(private router: Router) {

  }

  menuServicios: MenuServicios[] = [
    {
      title: 'Cartografiado geológico',
      description: 'Mapeamos la geológia para tus proyectos.',
      route: '/servicio-detalle',
      image_url: 'assets/img/servicios/servicio_geo1.png'
    },
    {
      title: 'Geología Estructural',
      description: 'Analizamos las estructuras que modelan tu proyecto.',
      route: '/servicio-detalle',
      image_url: 'assets/img/servicios/servicio_geo2.png'
    },
    {
      title: 'Teledetección',
      description: 'Interpretación geológica y estructural de imagenes satelitales.',
      route: '/servicio-detalle',
      image_url: 'assets/img/servicios/servicio_geo3.png'
    },
    {
      title: 'Geotecnia',
      description: 'Optimizamos tu diseño con análisis geotécnico preciso.',
      route: '/servicio-detalle',
      image_url: 'assets/img/servicios/servicio_geo4.png'
    },
    {
      title: 'Núcleo Orientado',
      description: 'Capacitación especializada en núcleo orientado.',
      route: '/servicio-detalle',
      image_url: 'assets/img/servicios/servicio_geo5.png'
    },
    {
      title: 'Peligros Geológicos',
      description: 'Ciencia aplicada para la gestión de peligros geólogicos.',
      route: '/servicio-detalle',
      image_url: 'assets/img/servicios/servicio_geo6.png'
    },
    // {
    //   title: 'Curso de Geología',
    //   description: 'Aprende los fundamentos de la geología con expertos y accede a material interactivo.',
    //   route: '',
    //   image_url: 'assets/img/servicios/servicio_geo1.jpg'
    // },
    // {
    //   title: 'Mapas Geológicos',
    //   description: 'Accede a mapas interactivos y visualiza información detallada sobre suelos y rocas.',
    //   route: '',
    //   image_url: 'assets/img/servicios/servicio_geo2.jpg'
    // },
    // {
    //   title: 'Consultorías Especializadas',
    //   description: 'Asesoría personalizada para tus proyectos de minería, exploración y geología.',
    //   route: '',
    //   image_url: 'assets/img/servicios/servicio_geo3.jpg'
    // },
  ];
}
