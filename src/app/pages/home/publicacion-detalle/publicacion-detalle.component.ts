import { Component, Input } from '@angular/core';
export interface PublicacionDetalle {
  id: number;
  titulo: string;
  contenido: string;
  descripcion: string;
  autores?: string;
  fecha?: string;
  enlace: string;
  imagen: string;
}



@Component({
  selector: 'app-publicacion-detalle',
  imports: [],
  templateUrl: './publicacion-detalle.component.html',
})
export class PublicacionDetalleComponent {

  @Input() data!: PublicacionDetalle;
}
