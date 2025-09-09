import { AfterViewInit, Component, ElementRef, input, ViewChild } from '@angular/core';

// import Swiper JS
import Swiper from 'swiper';
import { Navigation, Pagination } from 'swiper/modules';

// import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

export interface Slide {
  imagen: string;
  titulo: string;
  descripcion: string;
}

@Component({
  selector: 'app-carrusel-campo',
  imports: [],
  templateUrl: './carrusel-campo.component.html',
  styles: `
  .swiper{
    width: 100%;
    height: 500px;
  }

  `
})
export class CarruselCampoComponent implements AfterViewInit {

  slides = input.required<Slide[]>();
  //swiperDiv = viewChild.required<ElementRef>('swiperDiv');

  @ViewChild('swiperDiv') swiperDiv!: ElementRef;

  ngAfterViewInit(): void {
    const element = this.swiperDiv.nativeElement;
    if (!element) return;

    // console.log(element);
    const swiper = new Swiper(element, {
      // Optional parameters
      direction: 'horizontal',
      loop: true,

      modules:[Navigation, Pagination ],

      // If we need pagination
      pagination: {
        el: '.swiper-pagination',
      },

      // Navigation arrows
      navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
      },

      // And if we need scrollbar
      scrollbar: {
        el: '.swiper-scrollbar',
      },
    });

  }
}
