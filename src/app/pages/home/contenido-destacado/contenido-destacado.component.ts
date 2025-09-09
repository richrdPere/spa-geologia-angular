import { Component } from '@angular/core';
import { PublicacionDetalle, PublicacionDetalleComponent } from "../publicacion-detalle/publicacion-detalle.component";

interface Publicacion extends PublicacionDetalle {
  id: number;
  descripcion: string;
  imagen: string;
  enlace: string;
}


@Component({
  selector: 'app-contenido-destacado',
  imports: [PublicacionDetalleComponent],
  templateUrl: './contenido-destacado.component.html',
})
export class ContenidoDestacadoComponent {
  publicaciones: PublicacionDetalle[] = [
    {
      id: 1,
      titulo: 'Estimación de la Porosidad en Litologías de Ambientes Volcánico: Metodologías y Resultados en un Caso de Estudio',
      descripcion: 'La presentación tiene como objetivo caracterizar y cuantificar la porosidad de diferentes litologías en un ambiente volcánico...',
      imagen: 'assets/img/capacitaciones/capacitacion_geo1.jpg',
      contenido: `
        <p>La porosidad es una propiedad de los materiales geológicos esencial...</p>
        <p>La aproximación más comúnmente usada son las pruebas de bombeo...</p>
      `,
      enlace: '#'
    },
    {
      id: 2,
      titulo: 'Evaporación y Recarga en Condiciones Áridas: Influencia del Parámetro Succión Crítica en Modelos de Flujo Parcialmente Saturado',
      descripcion: 'En esta presentación se analiza el efecto de diferentes formulaciones de succión crítica en las estimaciones de flujo capilar...',
      imagen: 'assets/img/capacitaciones/capacitacion_geo2.jpg',
      contenido: `
        <p>La porosidad es una propiedad de los materiales geológicos esencial...</p>
        <p>La aproximación más comúnmente usada son las pruebas de bombeo...</p>
      `,
      enlace: '#'
    },
    {
      id: 3,
      titulo: 'Caracterización Físico-Química de Pit Lakes Usando Google Earth Engine – El Caso de Berkeley Pit Lake',
      descripcion: 'Esta presentación propone un enfoque que ayuda a detectar posibles problemas ambientales de manera temprana...',
      imagen: 'assets/img/capacitaciones/capacitacion_geo3.jpg',
      contenido: `
        <p>La porosidad es una propiedad de los materiales geológicos esencial...</p>
        <p>La aproximación más comúnmente usada son las pruebas de bombeo...</p>
      `,
      enlace: '#'
    },
    {
      id: 4,
      titulo: 'Integración de Información Meteorológica Observada y de Sensoramiento Remoto Utilizando Machine Learning...',
      descripcion: 'Este artículo presenta un enfoque metodológico que ofrece una herramienta robusta para hacer frente a los desafíos del cambio climático...',
      imagen: 'assets/img/capacitaciones/capacitacion_geo4.jpg',
      contenido: `
        <p>La porosidad es una propiedad de los materiales geológicos esencial...</p>
        <p>La aproximación más comúnmente usada son las pruebas de bombeo...</p>
      `,
      enlace: '#'
    }
  ];

  publicacionSeleccionada: Publicacion | null = null;

  abrirDetalle(pub: Publicacion) {
    this.publicacionSeleccionada = pub;
  }

  cerrarDetalle() {
    this.publicacionSeleccionada = null;
  }
}
