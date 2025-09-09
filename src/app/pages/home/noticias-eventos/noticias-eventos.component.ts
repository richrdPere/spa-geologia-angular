import { Component } from '@angular/core';

interface NoticiaEvento {
  id: number;
  titulo: string;
  descripcion: string;
  icono: string;
  enlace: string;
}

@Component({
  selector: 'app-noticias-eventos',
  imports: [],
  templateUrl: './noticias-eventos.component.html',
})
export class NoticiasEventosComponent {
  noticiasEventos: NoticiaEvento[] = [
    {
      id: 1,
      titulo: 'Lanzamiento de Nueva Plataforma',
      descripcion:
        'Nuestra empresa presentará su nueva plataforma digital para optimizar la gestión de datos y brindar mejores servicios a nuestros clientes.',
      icono: 'https://cdn-icons-png.flaticon.com/512/2910/2910768.png',
      enlace: '#'
    },
    {
      id: 2,
      titulo: 'Conferencia de Tecnología',
      descripcion:
        'Participaremos en la conferencia internacional de innovación tecnológica, donde mostraremos nuestros últimos avances en el sector.',
      icono: 'https://cdn-icons-png.flaticon.com/512/2302/2302834.png',
      enlace: '#'
    },
    {
      id: 3,
      titulo: 'Evento de Networking Empresarial',
      descripcion:
        'Te invitamos a un evento exclusivo para conectar con líderes empresariales y descubrir nuevas oportunidades de colaboración.',
      icono: 'https://cdn-icons-png.flaticon.com/512/942/942751.png',
      enlace: '#'
    }
  ];
}
