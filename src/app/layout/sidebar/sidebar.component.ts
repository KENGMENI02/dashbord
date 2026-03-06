import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-sidebar',
  standalone: true,
 imports: [RouterLink, RouterLinkActive, CommonModule], 
  templateUrl: './sidebar.component.html'
})
export class SidebarComponent {

  authService = inject(AuthService);
  router = inject(Router);

  menuOuvert: boolean = false;

  toggleMenu() {
    this.menuOuvert = !this.menuOuvert;
  }

  onDeconnecter() {
    this.authService.deconnecter();
    this.router.navigate(['/login']);
  }
}
