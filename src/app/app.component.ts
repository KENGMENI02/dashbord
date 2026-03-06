import { Component, inject, ViewChild } from '@angular/core';
import { Router, RouterOutlet, NavigationEnd } from '@angular/router';
import { NgIf } from '@angular/common';
import { SidebarComponent } from './layout/sidebar/sidebar.component';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NgIf, SidebarComponent],
  templateUrl: './app.component.html',
})
export class AppComponent {

  @ViewChild(SidebarComponent) sidebar!: SidebarComponent;

  private router = inject(Router);

  private pagesPubliques = ['/login', '/register', '/not-found'];

  // Vérification initiale dès le démarrage
  afficherSidebar: boolean = this.verifierUrl(this.router.url);

  constructor() {
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event: any) => {
        this.afficherSidebar = this.verifierUrl(event.urlAfterRedirects);
      });
  }

  private verifierUrl(url: string): boolean {
    // Si l'URL est vide ou '/' → pas de sidebar (redirige vers login)
    if (!url || url === '/') return false;
    return !this.pagesPubliques.some(page => url.startsWith(page));
  }
}