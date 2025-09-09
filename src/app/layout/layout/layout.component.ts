import { Component, OnInit } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { ThemeService } from '../../services/theme.service';
import { NavbarComponent } from "../../components/navbar/navbar.component";
import { FooterComponent } from "../../components/footer/footer.component";

@Component({
  selector: 'app-layout',
  imports: [RouterOutlet, NavbarComponent, FooterComponent],
  templateUrl: './layout.component.html',
})
export class LayoutComponent implements OnInit {
  theme: string = 'light';

  constructor(private themeService: ThemeService) { }

  ngOnInit(): void {
    this.theme = this.themeService.getTheme();
  }

  toggleTheme() {
    this.themeService.toggleTheme();
    this.theme = this.themeService.getTheme();
  }


  // Toggle de tema seguro para SSR
  // toggleTheme() {
  //   const isBrowser = typeof window !== 'undefined' && typeof document !== 'undefined';
  //   if (!isBrowser) return;

  //   const html = document.documentElement;
  //   const current = html.getAttribute('data-theme') || 'light';
  //   const next = current === 'light' ? 'dark' : 'light';
  //   html.setAttribute('data-theme', next);

  //   if (typeof localStorage !== 'undefined') {
  //     localStorage.setItem('theme', next);
  //   }
  // }

  // constructor() {
  //   // aplicar tema guardado (sin romper SSR)
  //   const isBrowser = typeof window !== 'undefined' && typeof document !== 'undefined';
  //   if (isBrowser) {
  //     const saved = typeof localStorage !== 'undefined' ? localStorage.getItem('theme') : null;
  //     document.documentElement.setAttribute('data-theme', saved || 'light');
  //   }
  // }
}
