import { Component,AfterViewInit  } from '@angular/core';
import * as AOS from 'aos';

@Component({
  selector: 'app-about',
  imports: [],
  templateUrl: './about.component.html',
})
export class AboutComponent implements AfterViewInit{
  ngAfterViewInit(): void {
    AOS.init({ duration: 1000, once: true });
  }
}
