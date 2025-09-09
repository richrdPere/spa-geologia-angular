import { Component } from '@angular/core';

interface Capacitacion {
  id: number;
  titulo: string;
  descripcion: string;
  instructor: string;
  fecha: string;
  duracion: string;
  imagen: string;
}

@Component({
  selector: 'app-capacitaciones',
  imports: [],
  templateUrl: './capacitaciones.component.html',
})
export class CapacitacionesComponent {
  capacitaciones: Capacitacion[] = [
    {
      id: 1,
      titulo: 'Introducción a la Geología',
      descripcion: 'Aprende los conceptos básicos de la geología y su aplicación práctica.',
      instructor: 'Ing. Ricardo Torres',
      fecha: '15/09/2025',
      duracion: '3 horas',
      imagen: 'assets/img/capacitaciones/capacitacion_geo1.jpg'
    },
    {
      id: 2,
      titulo: 'Análisis de Suelos y Rocas',
      descripcion: 'Capacitación avanzada en muestreo y análisis de suelos.',
      instructor: 'Dra. María Gómez',
      fecha: '25/09/2025',
      duracion: '4 horas',
      imagen: 'assets/img/capacitaciones/capacitacion_geo2.jpg'
    },
    {
      id: 3,
      titulo: 'Uso de Herramientas SIG',
      descripcion: 'Aprende a manejar software de sistemas de información geográfica.',
      instructor: 'Lic. Juan Pérez',
      fecha: '02/10/2025',
      duracion: '5 horas',
      imagen: 'assets/img/capacitaciones/capacitacion_geo3.jpg'
    }
  ];
}
